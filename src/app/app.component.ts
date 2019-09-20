import { Component, NgZone, ComponentFactoryResolver, ViewChild,
    AfterViewInit, AfterViewChecked, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, NavigationEnd, NavigationStart } from '@angular/router';

import { HeaderComponent } from './components/header/header.component';

import { MatIconRegistry } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';

import { MatSidenav } from '@angular/material';

import { ChapterListService, mainDBService } from './services/coursedb.service';
import { ChapterQuestionBankService } from './services/chapter-question-bank.service';

import { BookmarkService } from './components/bookmarks/service/bookmark.service';
import { TagsService } from './components/tags/service/tags-add-dialog.service';
import { SidebarComponent } from './components/sidebar/sidebar.component';

import { PageService } from './services/page.service';
import { SoundService } from './services/sound.service';
import { AlertService } from './services/alert/alert.service';
import { InteractiveDBService } from './services/interactive.dbservice.service';
import { UserdbService } from './services/userdb.service'
import { LearningPointsService } from './services/learning-points.service'
import { Common } from './services/common';

import { LogginService } from './services/loggin.service';
import { AppDefaultsService } from './services/app-defaults.service';
import { QuestionBankDBService } from './services/questionbank.dbservice.service'

import * as PouchDB from 'pouchdb';
import { localDB, localDBService } from './services/localdb.service';
import { HttpClient } from '@angular/common/http';
import { ActivateService } from './homepage/activate/activate.service';
import { MatDialog } from '@angular/material';

import { ActivateComponent } from './homepage/activate/activate.component';

const Pouch: PouchDB.Static = (PouchDB as any).default;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit, AfterViewChecked {
  private messages = [];
  private currentPage: any;
  private history: Array<any> = [];

  private subscriptions = [];

  private current_page;

  private price:String;
  private courseid: number;

  userLoggerd: Boolean;

  @ViewChild('sidenav', {static: false}) sidenav: MatSidenav;
  @ViewChild('sidenavRight', {static: false}) sidenavRight: MatSidenav;
  @ViewChild('sidebar', {static: false}) sidebar: SidebarComponent;

  @ViewChild('header', {static: false}) header: HeaderComponent;
  sources: Array<Object>;
  oldHeaderHeight = 0;

  style: any = {
    head: {
      height: 0
    },
    body: {
      paddingTop: 0,
      height: 0
    }
  };

  // loaded
  private loadedLocalSettings  = false;
  private loadedRemoteettings  = false;

  private progress;
  private start_time = 0;

  appLoading = true;

  promiseLoadLocal;
  promiseLoadRemote;
  promiseChapterList;
  promiseCredentialTest;

  loginRetries = 0;

  cChap = 1;
  chaptreCount = 15;

  courseChached = false;
  appDefaultsLoaded = false;

  rightSideNavItem: string;
  view: boolean;
  isMobile: boolean;

  pageLodingProgress:any;

  navHistory:Array<any> = [];

  constructor(
    private _componentFactoryResolver: ComponentFactoryResolver,
    private zone: NgZone,
    private http: HttpClient,
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer,
    private appDefaultsService: AppDefaultsService,
    private bookmarkService: BookmarkService,
    private tagsService: TagsService,
    private changeRef: ChangeDetectorRef,
    private router: Router,
    private pageService: PageService,
    private chapterListService: ChapterListService,
    private soundService: SoundService,
    private alertService: AlertService,
    private logginService: LogginService,
    private userDB: UserdbService,
    private mainDBService: mainDBService,
    private activateService: ActivateService,
    private learningPointsService: LearningPointsService,
    private questionBankDBService: QuestionBankDBService,
    private interactiveDBService: InteractiveDBService,
    private localDBService: localDBService,
    private dialog: MatDialog,
    ) {
    if (window['isMobile']) this.isMobile = true;
    this._construct();
  }

  _construct() {
    this.appLoading = true;
    this.userLoggerd = false;
    // LogginService.softLogout();
    this.start_time = (new Date()).getTime();
    console.info('Starting');

    this.subscriptions.push(this.router.events.subscribe(data => {
      if (data instanceof NavigationStart) {
        //if (this.pageLodingProgress == undefined) this.pageLodingProgress = AlertService.showProgress();
      }
      if (data instanceof NavigationEnd) {
        console.log(this.router.url)
        if (this.navHistory[this.navHistory.length-1] !== this.router.url) this.navHistory.push(this.router.url);

        const url = data.urlAfterRedirects ? data.urlAfterRedirects : data.url;
        let i = url.indexOf('/', 1);
        i = i > 0 ? i - 1 : url.length;
        const _currentPage = url.substr(1, i);

        if (!LogginService.isLogged() &&
          _currentPage !== '' &&
          _currentPage !== 'data' &&
          _currentPage !== 'login' &&
          _currentPage !== 'register') {
            LogginService.redirectAfterLogin = url;
        }

        if (_currentPage !== 'chapter' && _currentPage !== 'unit') {
          const backgroundHTML: any = document.getElementsByClassName('background')[0];
          backgroundHTML.style.backgroundImage = 'none';
        }

        //if (this.pageLodingProgress !== undefined) this.pageLodingProgress.close()
      }
    }));

    LogginService.loginEvent.subscribe((ev: any) => {
      if (ev.action == LogginService.EVENT_LOGIN) {
        this.afterLogin();
      } else if (ev.action === LogginService.EVENT_LOGOUT) {
        this.userLoggerd = false;
        this.userDB.close();
        this.progress.close();
        this.router.navigate(['login']);
      }
    });

    // Check is activated course
    this.mainDBService.getInstance().then((inst)=>{
      this.activateService.isActivated(inst.courseid);
      this.courseid = Number(inst.courseid);
      this.price = inst.price;
    });

    this.subscriptions.push(Common.activationEvent.subscribe(data => {
      //if (data.action == 'ACTIVE') this.isActivated = data.value;
      if (data.action == 'SHOW_ACTIVATION') this.activate();
    }));

    this.subscriptions.push(Common.events.subscribe(eve=>{
      if (eve == 'NAV_GO_BACK'){
        this.navHistory.pop();
        const lastUrl = this.navHistory[this.navHistory.length-1];
        this.router.navigate([lastUrl]);
      }
    })

    );
  }

  activate() {
    const dialogRef = this.dialog.open(ActivateComponent, {width: '50vw'});
    dialogRef.componentInstance.chapter = this.courseid;
    dialogRef.componentInstance.name = window['mainHeaderTxt'];
    dialogRef.componentInstance.description = window['mainHeaderTxt'];
    dialogRef.componentInstance.price = this.price;

    const ds = dialogRef.afterClosed().subscribe((ret: any) => {
      //this.isActivated = ret;
      this.changeRef.markForCheck();
      ds.unsubscribe();
    });
  }

  // Message Recever function
  ngAfterViewInit() {
    window.addEventListener('resize', () => {
      this.ngOnChanges();
    });

    setTimeout(() => {
      this.ngOnChanges();
    }, 1);

    /* this.localDBService.getInstance().then(inst=>{
      inst.init();
    }) */
    //this.questionBankDBService.init();
    //this.interactiveDBService.init();
    // this.chapterInits();

    this.prepaireApp().then(r => {
      if (!this.userLoggerd) {
        //this.router.navigate(['login']);
        LogginService.loginAsGuest();
      } else {
        this.afterLogin();
      }
    }).catch(r => {
      //this.router.navigate(['login']);
      LogginService.loginAsGuest();
    });

    document.addEventListener('deviceready', onDeviceReady, false);
    function onDeviceReady() {
      const nav: any = navigator;
      window['cordova'] = true;
      nav.splashscreen.hide();
    }

    if (this.sidenav) this.sidenav.close();


    // Registering messageing service
    /*     console.log('Registering messageing service');
      window['messageHandler'] = {
        zone: this.zone,
        componentFn: (value) => this.send(value),
        component: this
      };
      window['comp'] = this;

      //Injecting messageReceverJS
      const script = document.createElement('script');
      script.innerHTML = 'function sendToApp(data){window[\'messageHandler\'].zone.run(() => {window[\'messageHandler\'].component.send(data);})}';
      document.getElementsByTagName('head')[0].appendChild(script);
    */

    // (<any>navigator).splashscreen.hide();

    // this.changeRef.detectChanges();

  }

  prepaireApp() {
    return new Promise<any>((resolve, reject) => {
      this.promiseLoadLocal = this.appDefaultsService.getLocalSettings();
      this.promiseLoadLocal.then(val => {
        console.log('promiseLoadLocal Complete');
        this.loadedLocalSettings = true;
      })
      .catch(err => {
        console.log('Loading Error (LoadLocal)', err);
      });
      this.promiseLoadRemote = this.appDefaultsService.getRemoteSettings();
      this.promiseLoadRemote.then(val => {
        console.log('promiseLoadRemote Complete');
        this.loadedRemoteettings = true;
      })
      .catch(err => {
        console.log('Loading Error (LoadRemote)', err);
      });
      this.promiseChapterList = this.chapterListService.init();
      this.promiseChapterList.then(val => {
        this.courseChached = true;
        this.chapterListService.reBuildKnowledgeMaps();
        console.log('promiseChapterList Complete');
      })
      .catch(err => {
        console.log('Loading Error (ChapterList)', err);
      });
      this.promiseCredentialTest = this.logginService.checkExistingCredentials();
      this.promiseCredentialTest.then(val => {
        console.log('promiseCredentialTest Complete');
      })
      .catch(err => {
        console.log('Loading Error (CredentialTest)', err);
      });

      this.progress = AlertService.showProgress();
      const allpromises = [
        this.promiseLoadLocal,
        this.promiseLoadRemote,
        this.promiseChapterList,
        this.promiseCredentialTest
      ]

      for (let i = 1; i <= 15; i++) {
        const CQBService = new ChapterQuestionBankService(this.http);
        CQBService.initialize(window['subject'] + '_chap' + i + '_qb');
        const ccx = CQBService.fetch().then(r => {
          // CQBService.close();
        })
        allpromises.push(ccx);
      }

      Promise.all(allpromises).then(result => {
        console.log('Completed : ' + ((new Date()).getTime() - this.start_time));
        this.progress.close();
        this.appLoading = false;
        resolve(true);
      }).catch(error => {
        console.log('Loading Error ' + error);
        this.appLoading = false;
        this.progress.close();
        this.errorLoading();
        reject(false);
      });
    });
  }

  afterLogin() {
    this.loginRetries++;
    const progress = AlertService.showProgress();
    const databaseName = 'userdb-' + UserdbService.hexencode(LogginService.userData.userName);
    const db = new Pouch(databaseName);
    console.log('User Replicating');
    if (LogginService.userData.userName == 'guest') {
      this.finishedLogin();
      progress.close();
    } else {
      db.replicate.from(window['dbUrl'] + databaseName, {live: false})
      .on('complete', (info) => {
        console.log('Login Complete');
        db.close();
        this.finishedLogin();
        progress.close();
      })
      .on('denied', (err) => {
        // a document failed to replicate (e.g. due to permissions)
        console.log(err);
        db.close();
        progress.close();
        if (this.loginRetries > 3) {
          this.finishedLogin();
        } else { this.afterLogin(); }  // retry
      })
      .on('error', (err) => {
        // handle error
        console.log(err);
        db.close();
        progress.close();
        if (this.loginRetries > 3) {
          this.finishedLogin();
        } else { this.afterLogin(); }  // retry
      });
    }
  }

  finishedLogin() {
    this.userDB.init().then(() => {
      this.userDB.put('lastaccess', {'time': new Date().getTime() });
    }).catch((error)=>{
      console.log(error);
    })
    this.bookmarkService.getAllBookmarks();
    this.tagsService.getAllTags();
    this.chapterListService.init().then(() => {
      this.chapterListService.reBuildKnowledgeMaps();
    })
    this.router.navigate(['home']).then(r => {
      this.userLoggerd = true;

      /* if ( window['isMobile'] ){
        setTimeout(() => {
          this.headerCallBack('switchView');
        }, 500);
      } */
    });

  }

  chapterInits() {
    if (this.chaptreCount == this.cChap) { return; }
    const CQBService = new ChapterQuestionBankService(this.http);
    CQBService.initialize( window['subject'] + '_chap' + this.cChap + '_qb');
    CQBService.fetch().then(r => {
      this.cChap++;
      setTimeout(() => {
        CQBService.close();
      }, 10000);
      this.chapterInits();
    })
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  updateHeight(realHeight) {
      const head = document.getElementById('st-header');
      const body = document.getElementById('body');
      this.oldHeaderHeight = realHeight;

      const B = document.body,
          H = document.documentElement,
          height = Math.max( B.scrollHeight, B.offsetHeight, H.clientHeight, H.scrollHeight, H.offsetHeight );

      window.requestAnimationFrame(() => {
        this.style.head.height = realHeight + 'px';
        this.style.body.height = (height - realHeight) + 'px';
        this.style.body.paddingTop = realHeight + 'px';
        console.log(this.style.body.height);
      });
  }

  ngOnChanges() {
    const realHeight = this.header ? this.header.realHeight : 0;
    this.updateHeight(this.pageService.isFullscreen() ? 0 : realHeight);
  }

  ngOnInit() {
    this.subscriptions.push(
      this.pageService.fullscreen.subscribe((val: boolean) => {
        setTimeout(() => {
          const realHeight = this.header ? this.header.realHeight : 0;
          this.updateHeight(val ? 0 : realHeight);
        });
      })
    );

    this.subscriptions.push(
      this.pageService.route.subscribe(
      (val: any) => {
        if (this.sidenavRight) { this.sidenavRight.close(); }
        setTimeout(() => {
          this.current_page = val;
          if (val == '') {
            this.router.navigate([ !LogginService.isLogged() ? 'login' : 'home' ]);
          }
          /* if (this.sidenav && !window['isMobile']) {
            if (val == '' || val == 'home' || val == 'chapter' || val == 'unit' ) {
              //this.sidenav.open();
            } else {
              this.sidenav.close();
            }
          } else if (this.sidenav && window['isMobile']) { this.sidenav.close(); } */

          this.ngOnChanges();
          if (val != 'lesson') { this.pageService.setFullscreen(false); }
        });
    })
    );

    /*this.http.get('assets/app.json').toPromise().then(response => {
        this.header.data.settings = response.json();
    });*/

  }

  ngAfterViewChecked() {
  }

  headerCallBack(ev) {
    console.log(ev)
      if (ev == 'home') {
      this.sidebar.openChaptersPanel();
    } else if (ev == 'bookmark') {
      const bookmark_data = this.currentPage.getBookMark();
    } else if (ev == 'menu') {
      this.sidenav.toggle();

    } else if (ev == 'show_bookmarks') {
      if (this.isMobile) {
        this.router.navigate(['home/bookmark']);
      } else {
        this.rightSideNavItem = 'bookmark';
        this.sidenavRight.open();
      } 

    } else if (ev == 'show_search') {
      if(this.sidenav) this.sidenav.close();
      if (this.sidenavRight) this.sidenavRight.close();
      if (this.isMobile) {
        this.router.navigate(['home/search']);
      } else {
        this.rightSideNavItem = 'search';
        this.sidenavRight.open();
      }

    } else if (ev == 'show_tags') {
      if(this.sidenav) this.sidenav.close();
      if (this.sidenavRight) this.sidenavRight.close();
      if (this.isMobile) {
        this.router.navigate(['home/tags']);
      } else {
        this.rightSideNavItem = 'tag';
        this.sidenavRight.open();
      }
    } else if (ev == 'hide_tags') {
      if (!this.isMobile) this.sidenavRight.close();
      
    } else if (ev == 'hide_bookmarks') {
      if (!this.isMobile) this.sidenavRight.close();
    } else if (ev == 'menu_settings') {
    } else if (ev == 'switchView') {
      this.view = !this.view;
      this.sidenav.toggle();
    } else if (ev == 'tags') {
      const tags_data = this.currentPage.getTags();
    }
    
  }

  closeSideNav($ev){
    if (!this.isMobile) this.sidenavRight.close();
  }

  send(value) {
      console.log('calledFromOutside ' + value);
      this.messages.push({'text': value});
  }

  errorLoading() {
  }



}

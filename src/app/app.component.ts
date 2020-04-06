import { Component, NgZone, ComponentFactoryResolver, ViewChild,
    AfterViewInit, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, NavigationEnd, NavigationStart } from '@angular/router';

import { HeaderComponent } from './components/header/header.component';

import { MatIconRegistry } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';

import { MatSidenav } from '@angular/material';

import { ChapterListService } from './services/coursedb.service';
import { ChapterQuestionBankService } from './services/chapter-question-bank.service';

//import { BookmarkService } from './components/bookmarks/service/bookmark.service';
//import { TagsService } from './components/tags/service/tags-add-dialog.service';
import { SidebarComponent } from './components/sidebar/sidebar.component';

import { PageService } from './services/page.service';
import { SoundService } from './services/sound.service';
import { AlertService } from './services/alert/alert.service';
import { LearningPointsService } from './services/learning-points.service'
import { Common } from './services/common';

import { LogginService } from './services/loggin.service';
import { AppDefaultsService } from './services/app-defaults.service';

import * as PouchDB from 'pouchdb';
import { localDBService } from './services/localdb.service';
import { HttpClient } from '@angular/common/http';
import { ActivateService } from './homepage/activate/activate.service';
import { MatDialog } from '@angular/material';

import { ActivateComponent } from './homepage/activate/activate.component';
import { UserService } from './services/user.service';
import { WebreqService, webReturn } from './services/webreq.service';

const Pouch: PouchDB.Static = (PouchDB as any).default;

declare let gtag: Function;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit {
  private messages = [];
  private currentPage: any;
  private history: Array<any> = [];

  private subscriptions = [];

  private current_page;

  private price:String;
  private courseid: number;

  userLoggerd: Boolean;
  nopannels: Boolean;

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

  isGradeSubjectSelectionComponent:false;

  pageLodingProgress:any;

  navHistory:Array<any> = [];

  constructor(
    private _componentFactoryResolver: ComponentFactoryResolver,
    private zone: NgZone,
    private http: HttpClient,
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer,
    private appDefaultsService: AppDefaultsService,
    //private bookmarkService: BookmarkService,
    //private tagsService: TagsService,
    private changeRef: ChangeDetectorRef,
    private router: Router,
    private pageService: PageService,
    private chapterListService: ChapterListService,
    private soundService: SoundService,
    private alertService: AlertService,
    public logginService: LogginService,
    private activateService: ActivateService,
    private learningPointsService: LearningPointsService,
    //private interactiveDBService: InteractiveDBService,
    private localDBService: localDBService,
    private changeDetectorRef: ChangeDetectorRef,
    private dialog: MatDialog,
    private userservice: UserService,
    private webreq: WebreqService,
    ) {
    console.log(this.router)

    this.appLoading = true;
    this.userLoggerd = false;
    this.start_time = (new Date()).getTime();
    console.info('Starting');

    Common.variables.data_root = window['data_root']
    Common.variables.isMobile = window['isMobile']
    Common.variables.dbUrl = window['dbUrl']
    Common.variables.product = userservice.get_settings('last_selected_product');
    Common.variables.product_price = userservice.get_settings('last_selected_price');

    const tm:number = parseInt("" + (new Date()).getTime()/1000);
    Common.variables.time = tm;
    
    AppDefaultsService.selected_grade = userservice.get_settings('last_selected_grade');
    Common.variables.selected_grade = AppDefaultsService.selected_grade == 'al' ? 'al' : `g${AppDefaultsService.selected_grade}`;
    Common.variables.selected_subject = AppDefaultsService.selected_subject = userservice.get_settings('last_selected_subject');

    if (Common.variables.isMobile) this.isMobile = true;
    
    this.subscriptions.push(this.router.events.subscribe((data:any) => {
      if (data instanceof NavigationStart) {
        //if (this.pageLodingProgress == undefined) this.pageLodingProgress = this.alertService.showProgress();
        this.nopannels = (data.url.substr(0,9) == "/category");
      }
      if (data instanceof NavigationEnd) {
        console.log(this.router.url)
        if (this.navHistory[this.navHistory.length-1] !== this.router.url) this.navHistory.push(this.router.url);

        const url = data.urlAfterRedirects ? data.urlAfterRedirects : data.url;
        let i = url.indexOf('/', 1);
        i = i > 0 ? i - 1 : url.length;
        const _currentPage = url.substr(1, i);

        if (!this.logginService.isLogged() &&
          _currentPage !== '' &&
          _currentPage !== 'data' &&
          _currentPage !== 'login' &&
          _currentPage !== 'register') {
            this.logginService.redirectAfterLogin = url;
        }

        if (_currentPage !== 'chapter' && _currentPage !== 'unit') {
          const backgroundHTML: any = document.getElementsByClassName('background')[0];
          backgroundHTML.style.backgroundImage = 'none';
        }

        /* Google analytics */
        gtag('config', 'UA-160836530-2', { 'page_path': data.urlAfterRedirects } );

        //if (this.pageLodingProgress !== undefined) this.pageLodingProgress.close()
      }
    }));

    this.subscriptions.push(
      this.logginService.loginEvent.subscribe((ev: any) => {
        if (ev.action == this.logginService.EVENT_LOGIN) {
          this.afterLogin(ev.redirect);
        } else if (ev.action === this.logginService.EVENT_LOGOUT) {
          this.userLoggerd = false;
          this.userservice.remove_settings('token');
          this.progress.close();
          this.changeDetectorRef.markForCheck();
          this.router.navigate(['login'], { replaceUrl: true });
        }
      })
    );

    this.subscriptions.push(Common.activationEvent.subscribe(data => {
      //if (data.action == 'ACTIVE') this.isActivated = data.value;
      if (data.action == 'SHOW_ACTIVATION') this.activate();
    }));

    this.subscriptions.push(Common.events.subscribe(eve=>{
      switch (eve) {
        case 'NAV_GO_BACK':
          this.navHistory.pop();
          const lastUrl = this.navHistory[this.navHistory.length-1];
          this.router.navigate([lastUrl]);
          break;
        case 'LOAD_CHAPTERS':
          /* this.chapterListService.loadChapterData().then(()=>{
            this.bookmarkService.getAllBookmarks();
            this.tagsService.getAllTags();
          }) */
          break;
      }
    }));

    document.addEventListener('deviceready', ()=>{
      const nav: any = navigator;
      window['cordova'] = true;
      nav.splashscreen.hide();
    }, false);

    document.addEventListener("backbutton", (e)=>{
      e.preventDefault();
      Common.events.emit('NAV_GO_BACK');        
      return false;
    }, false);

  }

  activate() {
    const dialogRef = this.dialog.open(ActivateComponent, {width: '50vw'});
    dialogRef.componentInstance.chapter =   Common.variables.product;
    dialogRef.componentInstance.name = window['mainHeaderTxt'];
    dialogRef.componentInstance.description = window['mainHeaderTxt'];
    dialogRef.componentInstance.price = Common.variables.product_price;

    const ds = dialogRef.afterClosed().subscribe((ret: any) => {
      //this.isActivated = ret;
      this.changeRef.markForCheck();
      ds.unsubscribe();
    });
  }

  ngAfterViewInit() {
    window.addEventListener('resize', () => {
      this.ngOnChanges();
    });

    setTimeout(() => {
      this.ngOnChanges();
    }, 1);

    this.webreq.app_settings().then((res:any)=>{
      Common.appSettings = res.data;
    }).finally(()=>{
      this.prepaireApp().then(r => {
        this.changeDetectorRef.markForCheck();
        /* const token = this.userservice.get_settings('token');
        if (token){
          this.webreq.setToken(token);
          this.webreq.validateToken(token).then((r2:webReturn)=>{
            if (r2.status == true){
              Common.variables.time = Number(r2.msg);
              this.webreq.get_user_settings().then((res:any)=>{
                this.logginService.guruLogin(res);
              }).catch(()=>{
                this.router.navigate(['login']), { replaceUrl: true };
              })
            } else {
              this.router.navigate(['login'], { replaceUrl: true });
            }
          }).catch(()=>{
            this.router.navigate(['login'], { replaceUrl: true });
          })
        } else { */
          /* if (!this.userLoggerd) 
            this.router.navigate(['login'], { replaceUrl: true });
          else
            this.afterLogin(); */
        //}
        if (this.logginService.isLogged()) this.afterLogin();
      }).catch(r => {
        this.logginService.loginAsGuest();
      });
    });

    if (this.sidenav) this.sidenav.close();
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

      this.promiseCredentialTest = this.logginService.checkExistingCredentials();
      this.promiseCredentialTest.then(val => {
        console.log('promiseCredentialTest Complete');
      })
      .catch(err => {
        console.log('Loading Error (CredentialTest)', err);
      });

      this.progress = this.alertService.showProgress();
      const allpromises = [
        this.promiseLoadLocal,
        this.promiseLoadRemote,
      ]

      Promise.all(allpromises).then(result => {
        console.log('Completed : ' + ((new Date()).getTime() - this.start_time));
        this.appLoading = false;
        this.progress.close();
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


  afterLogin(redirect:any = false) {
    this.activateService.updateActivations().then(()=>{
      this.finishedLogin(redirect);
    });
  }

  finishedLogin(redirect:any = false) {
    this.userLoggerd = true;
    /* setTimeout(() => {
      if(AppDefaultsService.selected_grade && AppDefaultsService.selected_subject){
        nav = ['home', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject];
      }
      this.router.navigate(nav).then(r => {
        / * if ( Common.variables.isMobile ){
          setTimeout(() => {
            this.headerCallBack('switchView');
          }, 500);
        } * /
      });
    }, 100); */

    let nav:Array<any> = ['category'];
    if (redirect !== false && redirect !== '/home'){
      nav = [redirect];
    } else {
      if(AppDefaultsService.selected_grade && AppDefaultsService.selected_subject){
        nav = ['home', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject];
      }
    }
    this.router.navigate(nav);
  }

  chapterInits() {
    if (this.chaptreCount == this.cChap) { return; }
    const CQBService = new ChapterQuestionBankService(this.http);
    CQBService.initialize( Common.variables.selected_subject + '_chap' + this.cChap + '_qb');
    CQBService.fetch().then(r => {
      this.cChap++;
      setTimeout(() => {
        CQBService.close();
      }, 10000);
      this.chapterInits();
    })
  }

  ngOnDestroy() {
    /* this.subscriptions.forEach(element => {
      element.unsubscribe();
    }); */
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
      this.pageService.route.subscribe((val: any) => {
        if (this.sidenavRight) { this.sidenavRight.close(); }
        setTimeout(() => {
          this.current_page = val;
          /* if (val == '') {
            let nav = [ !this.logginService.isLogged() ? 'login' : 'home' ];
            if (this.logginService.isLogged() && AppDefaultsService.selected_grade && AppDefaultsService.selected_subject){
              nav = ['home', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject];
            }
            this.router.navigate(nav);
          } */
          /* if (this.sidenav && !Common.variables.isMobile) {
            if (val == '' || val == 'home' || val == 'chapter' || val == 'unit' ) {
              //this.sidenav.open();
            } else {
              this.sidenav.close();
            }
          } else if (this.sidenav && Common.variables.isMobile) { this.sidenav.close(); } */

          this.ngOnChanges();
          if (val != 'lesson') { this.pageService.setFullscreen(false); }
        });
    })
    );
  }

  headerCallBack(ev) {
    console.log(ev)
    if (ev == 'home') {
      this.router.navigate(['home', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject]);
      if (this.sidenav) this.sidenav.toggle();
    } else if (ev == 'category') {
      if (this.sidenav) this.sidenav.toggle();
      this.router.navigate(['category']);
    } else if (ev == 'subject') {
      if (this.sidenav) this.sidenav.toggle();
      this.router.navigate(['category', AppDefaultsService.selected_grade]);
    } else if (ev == 'bookmark') {
      const bookmark_data = this.currentPage.getBookMark();
    } else if (ev == 'menu') {
      if (this.sidenav) this.sidenav.toggle();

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

    } else if (ev == 'hide_search') {
      if (this.isMobile) {
        Common.events.emit('NAV_GO_BACK');
      } else 
        this.sidenavRight.close();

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

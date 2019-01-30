import { Component, NgZone, ComponentFactoryResolver, ViewChild,
    AfterViewInit, AfterViewChecked, OnChanges, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Headers, Http } from '@angular/http';
import { environment } from '../environments/environment';

import { HeaderComponent } from './components/header/header.component';

import { MdIconRegistry } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';

import { MdSidenav } from '@angular/material';

import { ChapterListService } from './services/coursedb.service';
import { ChapterQuestionBankService, Question } from './services/chapter-question-bank.service';

import { BookmarkService } from './components/bookmarks/service/bookmark.service';
import { TagsService } from './components/tags/service/tags-add-dialog.service';
import { SidebarComponent } from './components/sidebar/sidebar.component';

import { PageService } from './services/page.service';
import { SoundService } from './services/sound.service';
import { AlertService } from './services/alert/alert.service';
import { InteractiveDBService } from './services/interactive.dbservice.service';
import { UserdbService } from './services/userdb.service'
import { LearningPointsService } from './services/learning-points.service'

import { LogginService } from './services/loggin.service';
import { AppDefaultsService } from './services/app-defaults.service';
import { QuestionBankDBService } from './services/questionbank.dbservice.service'

import * as PouchDB from 'pouchdb';
import { localDB } from './services/localdb.service';
const Pouch: PouchDB.Static = (PouchDB as any).default;

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit, AfterViewInit, AfterViewChecked {
  private messages = [];
  private currentPage: any;
  private history: Array<any>= [];

  private subscriptions = [];

  private current_page;

  userLoggerd:Boolean;

  @ViewChild('sidenav') sidenav: MdSidenav;
  @ViewChild('sidenavRight') sidenavRight: MdSidenav;
  @ViewChild('sidebar') sidebar: SidebarComponent;

  @ViewChild('header') header: HeaderComponent;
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

  //loaded
  private loadedLocalSettings  = false;
  private loadedRemoteettings  = false;

  private progress;
  private start_time=0;

  appLoading = true;

  constructor(
    private _componentFactoryResolver: ComponentFactoryResolver,
    private zone: NgZone, private http: Http,
    iconRegistry: MdIconRegistry,
    sanitizer: DomSanitizer,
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
    private learningPointsService: LearningPointsService,
    private questionBankDBService: QuestionBankDBService,
    private interactiveDBService: InteractiveDBService,
    private localDB: localDB,
    )
  {
    this._construct();
  }

  promiseLoadLocal;
  promiseLoadRemote;
  promiseChapterList;
  promiseCredentialTest;

  _construct(){
    this.appLoading = true;
    this.userLoggerd = false;
    // LogginService.softLogout();
    this.start_time = (new Date()).getTime();
    console.info('Starting');

    this.subscriptions.push(this.router.events.subscribe(data => {
      if (data instanceof NavigationEnd){
        const url = data.urlAfterRedirects ? data.urlAfterRedirects : data.url;
        let i = url.indexOf('/', 1);
        i = i > 0 ? i - 1 : url.length;
        let _currentPage = url.substr(1, i);

        if (!LogginService.isLogged() &&
          _currentPage !== '' &&
          _currentPage !== "data" &&
          _currentPage !== "login" &&
          _currentPage !== "register")
        {
            LogginService.redirectAfterLogin = url;
        }

        if (_currentPage !== "chapter" && _currentPage !== "unit"){
          let backgroundHTML:any = document.getElementsByClassName('background')[0];
          backgroundHTML.style.backgroundImage = 'none';
        }
      }
    }));

    LogginService.loginEvent.subscribe((ev:any) => {
      if (ev.action == LogginService.EVENT_LOGIN){
        this.afterLogin();
      } else if (ev.action === LogginService.EVENT_LOGOUT){
        this.userLoggerd = false;
        this.userDB.close();
        this.progress.close();
        //this.router.navigate(['login']);
        this.tryLogin();
      }
    });

  }


  //Message Recever function
  ngAfterViewInit() {
    window.addEventListener('resize', () => {
      this.ngOnChanges();
    });

    setTimeout(() => {
      this.ngOnChanges();
    }, 1);

    this.localDB.init();
    this.questionBankDBService.init();
    this.interactiveDBService.init();
    //this.chapterInits();

    this.prepaireApp().then(r=>{
      if (!this.userLoggerd) //this.router.navigate(['login']);
        this.tryLogin();
      else this.afterLogin();
    }).catch(r=>{
      //this.router.navigate(['login']);
      this.tryLogin();
    });


    document.addEventListener("deviceready", onDeviceReady, false);
    function onDeviceReady() {
      let nav:any = navigator;
      nav.splashscreen.hide();
    }

    //Registering messageing service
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

    //(<any>navigator).splashscreen.hide();

    //this.changeRef.detectChanges();

  }

  prepaireApp(){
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
      let allpromises = [
        this.promiseLoadLocal,
        this.promiseLoadRemote,
        this.promiseChapterList,
        this.promiseCredentialTest
      ]

      for (let i = 1; i <= 15; i++) {
        let CQBService = new ChapterQuestionBankService();
        CQBService.initialize(window['subject'] + "_chap"+i+"_qb");
        let ccx = CQBService.fetch().then(r=>{
          //CQBService.close();
        })
        allpromises.push(ccx);
      }

      Promise.all(allpromises).then(result => {
        console.log('Completed : ' + ((new Date()).getTime()- this.start_time));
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

  loginRetries = 0;
  afterLogin(){
    this.loginRetries++;
    let progress = AlertService.showProgress();
    const databaseName = 'userdb-' + UserdbService.hexencode(LogginService.userData.userName);
    const db = new Pouch(databaseName);
    const options = {
      live: false,
      //retry: true,
      //continuous:true,
      auth:{
        username: window['user'].username,
        password: window['user'].password
      }
    }
    console.log('User Replicating');
    if (LogginService.userData.userName == "guest"){
      this.finishedLogin();
      progress.close();
    } else
      db.replicate.from(window['dbUrl'] + databaseName, options)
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
        if (this.loginRetries > 3){
          this.finishedLogin();
        } else this.afterLogin();  //retry
      })
      .on('error', (err) => {
        // handle error
        console.log(err);
        db.close();
        progress.close();
        if (this.loginRetries > 3){
          this.finishedLogin();
        } else this.afterLogin();  //retry
      });
  }

  finishedLogin(){
    this.userDB.init().then(()=>{
      this.userDB.put('lastaccess', {'time': new Date().getTime() });
    });
    this.bookmarkService.getAllBookmarks();
    this.tagsService.getAllTags();
    this.chapterListService.init().then(()=>{
      this.chapterListService.reBuildKnowledgeMaps();
    })
    this.router.navigate(['home']).then(r=>{
      this.userLoggerd = true;

      /* if ( window['mobilecheck']() ){
        setTimeout(() => {
          this.headerCallBack('switchView');
        }, 500);
      } */
    });

  }

  cChap = 1;
  chaptreCount = 15;
  chapterInits(){
    if (this.chaptreCount == this.cChap) return;
    let CQBService = new ChapterQuestionBankService();
    CQBService.initialize( window['subject'] + "_chap"+this.cChap+"_qb");
    CQBService.fetch().then(r=>{
      this.cChap++;
      setTimeout(() => {
        CQBService.close();
      }, 10000);
      this.chapterInits();
    })
  }

  courseChached:boolean = false;
  appDefaultsLoaded:boolean = false;

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  updateHeight(realHeight){
      let head = document.getElementById('st-header');
      let body = document.getElementById('body');
      this.oldHeaderHeight = realHeight;

      let B = document.body,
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
    let realHeight = this.header ? this.header.realHeight : 0;
    this.updateHeight(this.pageService.isFullscreen() ? 0 : realHeight);
  }

  ngOnInit() {
    this.subscriptions.push(
      this.pageService.fullscreen.subscribe((val: boolean) => {
        setTimeout(()=> {
          let realHeight = this.header ? this.header.realHeight : 0;
          this.updateHeight(val ? 0 : realHeight);
        });
      })
    );

    this.subscriptions.push(
      this.pageService.route.subscribe(
      (val: any) => {
        if (this.sidenavRight) this.sidenavRight.close();
        setTimeout(()=> {
          this.current_page = val;
          if (val == "") {
            this.router.navigate([ !LogginService.isLogged() ? 'login' : 'home' ]);
          }
          if (this.sidenav && !window['mobilecheck']())
            if (val == '' || val == 'home' || val == 'chapter' || val == 'unit' )
              this.sidenav.open(); else this.sidenav.close();
          else if (this.sidenav && window['mobilecheck']()) this.sidenav.close();

          this.ngOnChanges();
          if (val != 'lesson') this.pageService.setFullscreen(false);
        });
    })
    );

    /*this.http.get('assets/app.json').toPromise().then(response => {
        this.header.data.settings = response.json();
    });*/

  }

  ngAfterViewChecked() {
  }

  rightSideNavItem:string;
  view:boolean;
  headerCallBack(ev){
    console.log(ev)
    if (ev == 'home') {
      this.sidebar.openChaptersPanel();
    } else if (ev == 'bookmark') {
      const bookmark_data = this.currentPage.getBookMark();
    } else if (ev == 'menu'){
      this.sidenav.toggle();
    } else if (ev == 'show_bookmarks'){
      this.rightSideNavItem = 'bookmark';
      this.sidenavRight.open();
    } else if (ev == 'show_search'){
      this.rightSideNavItem = 'search';
      this.sidenavRight.open();
    } else if (ev == 'show_tags') {
      this.rightSideNavItem = 'tag';
      this.sidenavRight.open();
    } else if (ev == 'hide_bookmarks'){
      this.sidenavRight.close();
    } else if (ev == 'menu_settings'){
    } else if (ev == 'switchView'){
      this.view = !this.view;
      this.sidenav.toggle();
    } else if (ev == 'tags') {
      const tags_data = this.currentPage.getTags();
    } else if(ev == 'hide_tags'){
      this.rightSideNavItem = 'bookmark';
      this.sidenavRight.close();
    }
  }


  send(value) {
      console.log('calledFromOutside ' + value);
      this.messages.push({'text': value});
  }

  errorLoading(){
  }


  /* Guru Intergration codes */
  retryAmount = 0;
  retryCount = 3;
  tryLogin(){
    if (this.retryCount <= this.retryAmount){
      return;
    }
    let progress = AlertService.showProgress();
    this.logginService.login({username: window['user'].username, password: window['user'].password}).then(data=>{
      if (data === 404) {
        this.tryRegister();
      }
      this.changeRef.markForCheck();
      progress.close();
    }).catch(e=>{
      progress.close();
      this.tryRegister();
    });
    this.retryAmount++;
  }

  tryRegister(){

    let progress = AlertService.showProgress();
    let registerData:Array<any> = [
        window['user'].username,
        window['user'].fullname,
        window['user'].email,
        window['user'].school,
        window['user'].dob,
        window['user'].grade,
        window['user'].password
      ];
    this.logginService.registerUser(registerData).then(data=>{
      if(data){
        this.tryLogin();
      }
      progress.close();
    }).catch(e=>{
      progress.close();
    });
  }

}

import { Component, NgZone, ComponentFactoryResolver, ViewChild,
    AfterViewInit, AfterViewChecked, OnChanges, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Headers, Http } from '@angular/http';
import { environment } from '../environments/environment';

import { HeaderComponent } from './components/header/header.component';

import { MdIconRegistry } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';

import { MdSidenav } from '@angular/material';

import { UserdbService } from './services/userdb.service';
import { ChaptersDBService, UnitsDBService, LessonsDBService,
  TextbookDBService, ShortnoteDBService } from './services/coursedb.service';

import { BookmarkService } from './components/bookmarks/service/bookmark.service';
import { TagsService } from './components/tags/service/tags-add-dialog.service';
import { SidebarComponent } from './components/sidebar/sidebar.component';

import { PageService } from './services/page.service';
import { SoundService } from './services/sound.service';

import { UserService } from './services/user.service';
import { AppDefaultsService }            from './services/app-defaults.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit, AfterViewInit, AfterViewChecked {
  private messages = [];
  private currentPage: any;
  private history: Array<any>= [];
  current_page;

  userLoggerd:Boolean;

  @ViewChild('sidenav') sidenav: MdSidenav;
  @ViewChild('sidenavRight') sidenavRight: MdSidenav;
  @ViewChild('sidebar') sidebar: SidebarComponent;

  @ViewChild('header') header: HeaderComponent;
  public headerData: any = {view: false, settings: {}, user: {name: 'Kasun Jayawardana'}};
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

  constructor(private _componentFactoryResolver: ComponentFactoryResolver,
        private zone: NgZone, private http: Http,
        iconRegistry: MdIconRegistry,
        sanitizer: DomSanitizer,
        private appDefaultsService: AppDefaultsService,
        private database: UserdbService,
        private bookmarkService: BookmarkService,
        private tagSer: BookmarkService,
        private router: Router,
        private pageService: PageService,
        private chaptersDBService: ChaptersDBService,
        private userService: UserService,
        private soundService: SoundService
        ){

          UserService.login(false);
          UserService.loginEvent.subscribe(val =>{
            this.userLoggerd = val;
          })

          document.addEventListener('DOMContentLoaded', () => {
          }, false);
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

    this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(()=> {
        let realHeight = this.header ? this.header.realHeight : 0;
        this.updateHeight(val ? 0 : realHeight);
      });
    });

    this.pageService.route.subscribe(
      (val: any) => {
        setTimeout(()=> {
          this.current_page = val;
          if (this.sidenav)
            if (val == '' ||
              val == 'home' ||
              val == 'chapter' ||
              val == 'unit'
              ) this.sidenav.open(); else this.sidenav.close();
          this.ngOnChanges();
          if (val != 'lesson') this.pageService.setFullscreen(false);
        });
    });

    /*this.http.get('assets/app.json').toPromise().then(response => {
        this.header.data.settings = response.json();
    });*/
  }

  ngAfterViewChecked() {
  }

  view:boolean;
  headerCallBack(ev){
    if (ev == 'home'){
      this.sidebar.openChaptersPanel();
    } else if (ev == 'bookmark'){
      const bookmark_data = this.currentPage.getBookMark();
    } else if (ev == 'menu'){
      this.sidenav.toggle();
    } else if (ev == 'show_bookmarks'){
      this.sidenavRight.open();
    } else if (ev == 'hide_bookmarks'){
      this.sidenavRight.close();
    } else if (ev == 'menu_settings'){
    } else if (ev == 'switchView'){
      this.view = !this.view;
      this.sidenav.toggle();
    }
  }


  //Message Recever function
  ngAfterViewInit() {
    window.addEventListener('resize', () => {
      this.ngOnChanges();
    });

    setTimeout(() => {
      this.ngOnChanges();
    }, 1);

    //Registering messageing service
    console.log('Registering messageing service');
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
  }

  send(value) {
      console.log('calledFromOutside ' + value);
      this.messages.push({'text': value});
  }

}

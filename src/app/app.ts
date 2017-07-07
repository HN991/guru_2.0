import { Component, NgZone, ComponentFactoryResolver, ViewChild, 
    AfterViewInit, AfterViewChecked, OnChanges, OnInit } from '@angular/core';
import { Router }               from '@angular/router';
import { DB }                   from './services/db.service';
import { Headers, Http }        from '@angular/http';

import { HeaderComponent }      from './components/header/header.component';

//import { ViewComponent }        from './pages/view/view.component';
import { QuizComponent  }       from './pages/quiz/quiz.component';
//import { TextbookComponent  }   from './pages/textbook/textbook.component';

import { PageDirective, PageComponentInterface, PageItem }  from './pages/pages';

/*import { InfoContentDirective, InfoContentComponentInterface, InfoContentItem } from './pages/home/info';
import { HomeComponent }        from './pages/home/home.component';
import { InfoComponent }          from './pages/home/info/info.component';
import { LessoninfoComponent }    from './pages/home/lessoninfo/lessoninfo.component';*/
//import { ProfileComponent }    from './pages/profile/profile.component';

import { MdIconRegistry }         from '@angular/material';
import { DomSanitizer }           from '@angular/platform-browser';

import { MdSidenav }              from '@angular/material';

import { PouchDBService }         from "./services/pouchdbservice.service";

import { BookmarkService }        from './components/bookmarks/service/bookmark.service';
import { SidebarComponent }       from './components/sidebar/sidebar.component';

import { PageService }            from './services/page.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit, AfterViewInit, AfterViewChecked {
  private messages = [];
  private currentPage:any;
  private history:Array<any>=[];
  current_page;

  @ViewChild('sidenav') sidenav: MdSidenav;
  @ViewChild('sidenavRight') sidenavRight: MdSidenav;
  @ViewChild('sidebar') sidebar: SidebarComponent;

  @ViewChild('header') header:HeaderComponent;
  public headerData:any = {view:false, settings:{}, user:{name:"Kasun Jayawardana"}};
  sources:Array<Object>;

  chapters:any = []; 
  selectedChapterId:any; 
  showUnitButtonsOnSideBar:any = false; 

  style:any = {
    body:{
      height:0
    }
  };
  
  constructor(private _componentFactoryResolver: ComponentFactoryResolver,
        private zone:NgZone, private db:DB, private http:Http,
        iconRegistry: MdIconRegistry, sanitizer: DomSanitizer,
        private database: PouchDBService,
        private bookmarkService: BookmarkService,
        private router: Router,
        private pageService:PageService,

        ){ //, private router:Router

    /*iconRegistry.addSvgIcon( 'quiz', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/test.gif'));
    iconRegistry.addSvgIcon( 'lesson', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/lesson-section.gif'));
    iconRegistry.addSvgIcon( 'shortnote', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/shortnotes.gif'));
    iconRegistry.addSvgIcon( 'textbook', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/textbook.gif'));
    iconRegistry.addSvgIcon( 'activity', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/activity.gif'));*/
  }

  ngOnChanges() {
      let head = document.getElementById("st-header");
      let body = document.getElementById("body");
      //let foot = document.getElementById("foot");

      let B = document.body,
          H = document.documentElement,
          height = Math.max( B.scrollHeight, B.offsetHeight,H.clientHeight, H.scrollHeight, H.offsetHeight );

      //this.style.body.height = (height-head.offsetHeight-foot.offsetHeight) + "px";
      this.style.body.height = (height-head.offsetHeight) + "px";

      console.log(this.style.body.height);
  }

  ngOnInit() {
    this.pageService.route.subscribe(
      (val:any)=> {
        this.current_page = val;
        if (val == '' || val == 'home') this.sidenav.open(); else this.sidenav.close();
        //let pageData:string[] = this.pageService.getCurrentPageData();
      }
    );

    this.http.get("assets/app.json").toPromise().then(response => {
        this.header.data.settings = response.json();
    });

    this.database.init();
  }

  ngAfterViewChecked() {
  }

  headerCallBack(ev){
    if (ev == "home"){
      this.handleViews(["home"]);
      this.sidebar.openChaptersPanel();
    } else if (ev == "bookmark"){
      let bookmark_data = this.currentPage.getBookMark();
      this.bookmarkService.add(bookmark_data, bookmark_data.name);
    } else if (ev == "menu"){
      this.sidenav.toggle();
    } else if (ev == "show_bookmarks"){
      this.sidenavRight.toggle();
    } else if (ev == "menu_settings"){
      this.handleViews(["profile"]);
    } else if (ev == "back"){
      if (this.history.length > 0){
        let h = this.history[this.history.length-1];
        for(let f in h){
          let fn = this[f];
          fn(h[f]);
        }
        this.history.pop();
      }
      console.log("back");
    }
  }
  
  handleViews(data){
    this.history.push({handleViews:data});
    
    if (data[0]=="view"){
      /*this.sidenav.close().then(r=>{
        this.currentPage = this.loadComponent(new PageItem(ViewComponent, data[1]));
        this.currentPage.callBack.subscribe((_data:Object)=>{
          if (_data[0] == "modulename") this.header.data.modulename = _data[1];
        });
      });*/
    }  
    //Else Exam page
    else if (data[0]=="exam") {
      this.sidenav.close().then(r=>{
        this.currentPage = this.loadComponent(new PageItem(QuizComponent, data[1]));
        this.currentPage.callBack.subscribe((_data:Object)=>{
          
        });
      });
    }  
    //Else Profile
    else if (data[0]=="profile") {
      /*this.sidenav.close().then(r=>{
        this.currentPage = this.loadComponent(new PageItem(ProfileComponent, data[1]));
        this.currentPage.callBack.subscribe((_data:Object)=>{
        });
      });*/
    }  
    //Else Textbook page
    else if (data[0]=="textbook") {
      /*this.sidenav.close().then(r=>{
        this.currentPage = this.loadComponent(new PageItem(TextbookComponent, data[1]));
        this.currentPage.callBack.subscribe((_data:Object)=>{
          
        });
      });*/
    }  
    //Else Home page
    else if (data[0]=="home") {
      /*this.sidenav.open(); 
      this.showUnitButtonsOnSideBar = false;     
      let home = this.loadComponent(new PageItem(HomeComponent, {}));
      home.callBack.subscribe((_data:Object)=>{
        this.handleViews(_data);
      });*/
    }
    this.header.data.view = data[0];
  }

  @ViewChild(PageDirective) ContetnHost: PageDirective;
  loadComponent(item:PageItem) {

    this.history.push({loadComponent:item});

    let componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    let viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    let componentRef = viewContainerRef.createComponent(componentFactory);
    let ref:any = (<PageComponentInterface>componentRef.instance);
    ref.data = item.data;
    return ref;
  }

  handleSideBarCallbackEvent(data:any){
    if (data.call == "chapter"){
      /*this.selectedChapterId = data.values[0];
      this.db.getChapterById(this.selectedChapterId).then((response:any) => {
        let chapterView = this.loadComponent(new InfoContentItem(InfoComponent, response));
        chapterView.callBack.subscribe((data:Object)=>{
          this.showUnitButtonsOnSideBar = true;
          this.sidebar.selectedUnit = data;
          this.unitView(data);
        });
      });*/
      this.router.navigate(['/chapter', data.values[0]]);
    } else if (data.call == "unit"){
      this.selectedChapterId = data.values[0];
      let unitId = data.values[1];
      this.db.getUnitById(this.selectedChapterId, unitId).then((unit:any)=>{
        unit.chapterid = this.selectedChapterId;
        this.unitView(unit);
      });
    }
    this.header.data.view = 'home';
  }

  unitView(data){
      /*data.selectedLessonId = data.lessons[0].id;
      let unitView = this.loadComponent(new InfoContentItem(LessoninfoComponent, data));
      unitView.callBack.subscribe((_data:Object)=>{
        let call = _data[0];
        let chapterid = _data[1];
        let unitid = _data[2];
        let lessonid = _data[3];

        if (call == "lesson"){
          this.handleViews(["view", {chapterid: chapterid, unitid:unitid, lessonid:lessonid}]);
        } else if (call == "exam"){
          this.handleViews(["exam", {chapterid: chapterid, unitid:unitid, lessonid:lessonid}]);
        } else if (call == "textbook"){
          this.handleViews(["textbook", {chapterid: chapterid, unitid:unitid, lessonid:lessonid}]);
        }
      });*/
  }

  //Message Recever function
  ngAfterViewInit() {
    window.addEventListener('resize', ()=>{
      this.ngOnChanges();
    })

    setTimeout(() => {

      this.db.getAllChapters().then(response => {
          this.chapters = response;
      });
      
      //this.handleViews(["home"]);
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
    let script = document.createElement('script');
    script.innerHTML = "function sendToApp(data){window['messageHandler'].zone.run(() => {window['messageHandler'].component.send(data);})}";
    document.getElementsByTagName('head')[0].appendChild(script);
  }
  send(value) {
      console.log('calledFromOutside ' + value);
      this.messages.push({"text":value});
  }

}

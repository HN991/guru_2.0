import { Injectable, Component, Input, Output, EventEmitter, NgZone } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { Headers, Http } from '@angular/http';
import { Location } from '@angular/common';

import { PageService } from '../../services/page.service';
import { IconService } from '../../services/icon.service';

import { DB }                     from '../../services/db.service';

import { BookmarkService }        from '../../components/bookmarks/service/bookmark.service';


@Component({
  selector: 'header-comp',
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  @Input() data: any;
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  current_page = 'home';
  pageData;
  pageTitle = '';
  breadCrumb: any[];

  @Input() _height = 50;
  @Input() public realHeight = 50;

  showBack: Boolean = false;
  constructor(private zone: NgZone,
      private db: DB,
      private bookmarkService: BookmarkService,
      private pageService: PageService,
      private iconService: IconService,
      private _location: Location,
      private router: Router
      ){
    window['header'] = this;
    this.data = {settings: {name: '', subname: ''}};
    this.pageService.route.subscribe(val => {
      this.current_page = val;

      if (val == 'lesson') this.realHeight = 100;
      else this.realHeight = 50;
    });

    this.pageService.pageTitle.subscribe(val => {
      setTimeout(()=>{
        this.pageTitle = val;
        this.breadCrumb = []
      });
    });

    this.pageService.pageTitleBreadCrumb.subscribe(val => {
      this.pageTitle = '';
      this.breadCrumb = JSON.parse(val);
    });

    this.iconService.addSvgIcon('s_exam'      , 'assets/icons/s_test.svg');
    this.iconService.addSvgIcon('s_lesson'    , 'assets/icons/s_lesson-section.svg');
    this.iconService.addSvgIcon('s_shortnotes', 'assets/icons/s_shortnotes.svg');
    this.iconService.addSvgIcon('s_textbook'  , 'assets/icons/s_textbook.svg');
    this.iconService.addSvgIcon('s_acti'      , 'assets/icons/s_acti.svg');

    this.iconService.addSvgIcon('tb_bookmark' , 'assets/icons/tb_bookmark.svg');
    this.iconService.addSvgIcon('tb_tags'     , 'assets/icons/tb_tags.svg');
    this.iconService.addSvgIcon('tb_summary'  , 'assets/icons/tb_summary.svg');
    this.iconService.addSvgIcon('tb_textbook' , 'assets/icons/tb_textbook.svg');
  }

  updateSettings(key, value){
    this[key] = value;
  }

  home(){
    //this.callBack.emit("home");
    this.router.navigate(['home']);
  }

  back(){
    //this.callBack.emit("back");
    this._location.back();
  }

  bookmark(){
    //this.callBack.emit("bookmark");
    const name = '';
    /*if (this.current_page == 'lesson'){
      let pageData:string[] = this.pageService.getCurrentPageData();
      this.db.getLessonById(pageData[1],pageData[2],pageData[3]).then((lesson:any)=>{
        this.bookmarkService.add(this._location.path(), this.pageTitle);
      });
    } else
    this.bookmarkService.add(this._location.path());*/
    this.bookmarkService.add();
  }

  showBookmarks(){
    this.callBack.emit('show_bookmarks');
  }

  showMenu(){
    this.callBack.emit('menu');
  }

  userprofile(){
    //this.callBack.emit("menu_settings");
      this.router.navigate(['/profile']);
  }

  search(){}
  showTags(){}
  showNotesBookmarks(){}
  gotoExam(){}
  gotoLesson(){}
  gotoShortnotes(){}
  gotoTextBook(){}
  gotoActivitiy(){}

}

/*
@Injectable()
export class HeaderComponentSettings {
  constructor(private http:Http) { }
  updateSettings(key, value){
    window['header'].zone.run(() => {
      window['header'].updateSettings(key, value);
    });
  }
}*/
import { Injectable, Component, Input, Output, EventEmitter, NgZone } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { PageService } from '../../services/page.service';
import { Headers, Http } from '@angular/http';
import { Location } from '@angular/common';

import { DB }                     from '../../services/db.service';

import { BookmarkService }        from '../../components/bookmarks/service/bookmark.service';


@Component({
  selector: 'header-comp',
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  @Input() data:any;
  @Output() callBack:EventEmitter<any> = new EventEmitter();
  current_page;
  pageData;

  showBack:Boolean = false;
  constructor(private zone:NgZone,
      private db:DB, 
      private bookmarkService: BookmarkService,
      private pageService:PageService,
      private _location: Location,
      private router: Router
      ){
    window['header'] = this;
    this.data = {settings:{name:"", subname:""}};
    this.pageService.route.subscribe(val=>{
      this.current_page = val;
    });
  }

  updateSettings(key, value){
    this[key] = value;
  }

  home(){
    //this.callBack.emit("home");
    this.router.navigate(['']);
  }

  back(){
    //this.callBack.emit("back");
    this._location.back();
  }

  bookmark(){
    //this.callBack.emit("bookmark");
    let name = "";
    if (this.current_page == 'lesson'){
      let pageData:string[] = this.pageService.getCurrentPageData();
      this.db.getLessonById(pageData[1],pageData[2],pageData[3]).then((lesson:any)=>{
        this.bookmarkService.add(this._location.path(), lesson.name);
      });
    } else 
    this.bookmarkService.add(this._location.path());
  }

  showBookmarks(){
    this.callBack.emit("show_bookmarks");
  }

  showMenu(){
    this.callBack.emit("menu");
  }

  menu_settings(){
    //this.callBack.emit("menu_settings");
      this.router.navigate(['/profile']);
  }

  search(){
    
  }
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
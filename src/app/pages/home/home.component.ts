import { Component, AfterViewInit, ViewChild, Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';
import { PageDirective, PageComponentInterface, PageItem }  from '../pages';

import { Headers, Http }  from '@angular/http';
import { DB }             from '../../services/db.service';

import { InfoContentDirective, InfoContentComponentInterface, InfoContentItem } from './info';

import { InfoComponent }          from './info/info.component';
import { LessoninfoComponent }    from './lessoninfo/lessoninfo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit, PageComponentInterface {
  @Input() data:any = {};
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  chapters:any = []; 
  public selectedChapterId:any; 
  showUnitButtonsOnSideBar:any = false; 
  chapterDetails:any =  { objective:"",
                          summary:"", 
                          units:{
                            name:"", 
                            color:"",
                            lessons:[{name:"", color:""}]
                          }
                        }; 
  
  constructor(public http:Http, private db:DB, private _componentFactoryResolver: ComponentFactoryResolver){
  }

  ngAfterViewInit(){
    this.db.getAllChapters().then(response => {
        this.chapters = response;
    });
  }
/*
  handleCallbackEvent(data:any){
    if (data.call == "chapter"){
      this.selectedChapterId = data.values[0];
      this.db.getChapterById(this.selectedChapterId).then((response:any) => {
        let chapterView = this.loadComponent(new InfoContentItem(InfoComponent, response));
        chapterView.callBack.subscribe((data:Object)=>{
          this.showUnitButtonsOnSideBar = true;
          this.unitView(data);
        });
      });
    } else if (data.call == "unit"){
      this.selectedChapterId = data.values[0];
      let unitId = data.values[1];
      this.db.getUnitById(this.selectedChapterId, unitId).then((unit:any)=>{
        unit.chapterid = this.selectedChapterId;
        this.unitView(unit);
      });
    }
  }

  unitView(data){
      data.selectedLessonId = data.lessons[0].id;
      let unitView = this.loadComponent(new InfoContentItem(LessoninfoComponent, data));
      unitView.callBack.subscribe((_data:Object)=>{
        let call = _data[0];
        let chapterid = _data[1];
        let unitid = _data[2];
        let lessonid = _data[3];

        if (call == "lesson"){
          this.callBack.emit(["view", {chapterid: chapterid, unitid:unitid, lessonid:lessonid}]);
        } else if (call == "exam"){
          this.callBack.emit(["exam", {chapterid: chapterid, unitid:unitid, lessonid:lessonid}]);
        }
      });
  }

  @ViewChild(InfoContentDirective) ContetnHost: InfoContentDirective;
  loadComponent(item:InfoContentItem) {
    let componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    let viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    let componentRef = viewContainerRef.createComponent(componentFactory);
    let ref:any = (<InfoContentComponentInterface>componentRef.instance);
    ref.data = item.data;
    return ref;
  }*/
  
}
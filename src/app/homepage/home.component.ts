import { Component, AfterViewInit, ViewChild, Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';
//import { PageDirective, PageComponentInterface, PageItem }  from '../pages';

import { Headers, Http }  from '@angular/http';
import { DB }             from '../services/db.service';

import { InfoContentDirective, InfoContentComponentInterface, InfoContentItem } from './info';

/*import { InfoComponent }          from './info/info.component';
import { LessoninfoComponent }    from './lessoninfo/lessoninfo.component';*/

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {

  constructor(public http:Http, private db:DB, private _componentFactoryResolver: ComponentFactoryResolver){
  }

  ngAfterViewInit(){
    
  }
}
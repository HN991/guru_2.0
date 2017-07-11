import { Component, AfterViewInit, ViewChild, Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';

import { Headers, Http }  from '@angular/http';
import { DB }             from '../services/db.service';

import { InfoContentDirective, InfoContentComponentInterface, InfoContentItem } from './info';

import { PageService }    from '../services/page.service';      

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {

  constructor(public http:Http, private db:DB, 
  private _componentFactoryResolver: ComponentFactoryResolver,
  private pageService:PageService
  ){
  }

  ngAfterViewInit(){
    this.pageService.updatePageTitle("");
  }
}
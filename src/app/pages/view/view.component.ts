import { Component, OnInit, OnDestroy, Output, Input, EventEmitter } from '@angular/core';
//import { ActivatedRoute } from '@angular/router';
import { Headers, Http } from '@angular/http';

import { PageDirective, PageComponentInterface, PageItem }  from '../pages';

import { LessonViewComponent } from '../../components/lesson-view/lesson-view.component';

@Component({
  selector: 'app-view',
  template: `<lesson-view-comp [id]="id" [path]="path"></lesson-view-comp>`
})
export class ViewComponent implements OnInit, OnDestroy, PageComponentInterface {
  @Input() data:any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  id: any;
  path: any;
  paramsSub: any;
  
  constructor(private http:Http) { //, private activatedRoute: ActivatedRoute
    /*this.paramsSub = this.activatedRoute.params.subscribe(params => {
      this.id = params['id'];
      this.path = params['path'];
    });*/
  }
  
  ngOnInit() {
    
  }

  ngOnDestroy() {
    this.paramsSub.unsubscribe();
  }
}
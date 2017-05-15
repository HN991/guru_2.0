import { Component, Input, Output, EventEmitter,
  OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { ContentComponentInterface }    from '../contents';

import 'rxjs/Rx';

@Component({
  templateUrl: 'video.component.html'
})
export class VideoComponent implements ContentComponentInterface, OnDestroy {
  @Input() data: any;
  sources:any = {};
  @Output() callBack:EventEmitter<Object> = new EventEmitter();

  constructor(public http:Http){ 
  }

  ngOnInit() {
    this.sources = this.data.sources;
    var _t = this;

    let slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    let video: HTMLVideoElement = <HTMLVideoElement>document.getElementsByTagName('video')[0];
    video.width = slide_view_div.clientWidth;
    video.height = slide_view_div.clientHeight;
    video.addEventListener('loadeddata', function() {
        _t.callBack.emit({loaded:true});
    }, false);


  }

  ngOnDestroy() {
  }
}

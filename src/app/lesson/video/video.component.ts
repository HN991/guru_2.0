import { Component, Input, Output, EventEmitter,
  OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';
import { VgCoreModule, VgAPI, VgPlayer, VgMedia, VgEvents } from 'videogular2/core';
import { ContentComponentInterface }    from '../contents';

import 'rxjs/Rx';

@Component({
  templateUrl: 'video.component.html',
  styleUrls: ['./video.component.scss']
})
export class VideoComponent implements ContentComponentInterface, OnDestroy {
  @Input() data: any;
  sources:any = {};
  api:VgAPI;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
 
  @ViewChild('player') player:VgPlayer;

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

  @Output() getBookMark(){
    return {
      "duration"    :this.player.api.duration,
      "currentTime" :this.player.api.currentTime,
      "volume"      :this.player.api.volume,
    };
  }

  onPlayerReady(api:VgAPI) {
    this.api = api;

    this.api.getDefaultMedia().subscriptions.ended.subscribe(
        () => {
          this.callBack.emit("end");
        }
    );
  }
}

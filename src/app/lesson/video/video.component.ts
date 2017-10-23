import { Component, Input, Output, EventEmitter,
  OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';
import { VgCoreModule, VgAPI, VgPlayer, VgMedia, VgEvents, VgFullscreenAPI } from 'videogular2/core';
import { ContentComponentInterface }    from '../contents';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';
import { LearningPointsService }  from '../../services/learning-points.service';
import 'rxjs/Rx';

@Component({
  templateUrl: 'video.component.html',
  styleUrls: ['./video.component.scss']
})
export class VideoComponent implements ContentComponentInterface, OnDestroy {
  @Input() data: any;
  sources: any = {};
  api: VgAPI;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();

  @ViewChild('player') player: VgPlayer;

  subscriptions = [];

  constructor(
    public http: Http,
    private learningPointsService: LearningPointsService
    ){
  }
  onChangeFullscreen(){

  }
  ngOnInit() {
    this.sources = this.data.sources;
    const _t = this;

    const slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    const video: HTMLVideoElement = <HTMLVideoElement>document.getElementsByTagName('video')[0];
    video.width = slide_view_div.clientWidth;
    video.height = slide_view_div.clientHeight;
    video.addEventListener('loadeddata', function() {
        _t.callBack.emit({loaded: true});
    }, false);
    this.subscriptions.push(
      StudenttextbookDBService.studentTextBook$.subscribe(data=>{
        if(data){
            console.log(data);
            this.api.pause();
        }else{
            console.log(data);
            this.api.play();
        }
      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  @Output() getBookMark(){
    return {
      'duration'    : this.player.api.duration,
      'currentTime' : this.player.api.currentTime,
      'volume'      : this.player.api.volume,
    };
  }
    
  onPlayerReady(api: VgAPI) {
    this.api = api;
    this.api.fsAPI.nativeFullscreen = false;
    const video: HTMLVideoElement = <HTMLVideoElement>document.getElementsByTagName('video')[0];
    this.subscriptions.push(this.api.getDefaultMedia().subscriptions.ended.subscribe(
      () => {
        this.callBack.emit('end');
        if (this.api.fsAPI.isFullscreen){
          this.api.fsAPI.toggleFullscreen();
        }
        this.markCompleted();
      }
    ));

    this.subscriptions.push(this.api.getDefaultMedia().subscriptions.play.subscribe(() => {
      //if (!this.api.fsAPI.isFullscreen) this.api.fsAPI.toggleFullscreen();
    }));


    this.learningPointsService.addPoints(LearningPointsService.EVENT_ACTIVITY_VIEW);
  }

  private markCompleted(){

  }
}

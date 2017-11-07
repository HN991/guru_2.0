import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef,
  OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';
import { VgCoreModule, VgAPI, VgPlayer, VgMedia, VgEvents, VgFullscreenAPI } from 'videogular2/core';
import { ContentComponentInterface }    from '../contents';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';
import { MessageService }  from '../../services/message.service';
import { LearningPointsService }  from '../../services/learning-points.service';
import 'rxjs/Rx';

@Component({
  templateUrl: 'video.component.html',
  styleUrls: ['./video.component.scss'],
  //changeDetection: ChangeDetectionStrategy.OnPush
})
export class VideoComponent implements ContentComponentInterface, OnDestroy {
  @Input() data: any;
  sources:Array<any> = [];
  api: VgAPI;
  error:boolean;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();

  @ViewChild('player') player: VgPlayer;

  subscriptions = [];

  constructor(
    public http: Http,
    private messageService: MessageService,
    private changeRef: ChangeDetectorRef,
    private learningPointsService: LearningPointsService
    ){
  }

  onChangeFullscreen(){
  }

  ngOnInit() {
    this.error = false;
  
    this.isFileExist(this.data.sources[0].src).then(()=>{
      this.sources = this.data.sources;
      this.startVideo();
    }).catch(()=>{
      this.error = true;
      this.changeRef.markForCheck();
      this.callBack.emit({loaded: true});
    });
    
    this.subscriptions.push(
      StudenttextbookDBService.studentTextBook$.subscribe(data=>{
        if(data){
          console.log(data);
          this.api.pause();
        } else {
          console.log(data);
          this.api.play();
        }
      })
    );
  }

  public isFileExist(file){
    return new Promise<any>((resolve, reject)=>{
      this.http.get(file).toPromise().then(r=>resolve(true)).catch(e=>reject(e));
    });
  }

  startVideo(){
    const slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    const video: HTMLVideoElement = <HTMLVideoElement>document.getElementsByTagName('video')[0];
  
    video.addEventListener('loadeddata', ()=>{
      video.width = slide_view_div.clientWidth;
      video.height = slide_view_div.clientHeight;
      this.callBack.emit({loaded: true});
    }, false);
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

import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef,
  OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import 'rxjs/Rx';
import { HttpClient } from '@angular/common/http';
import { VgCoreModule, VgAPI, VgPlayer, VgMedia, VgEvents, VgFullscreenAPI } from 'videogular2/compiled/core';
import { ContentComponentInterface }    from '../contents';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';
import { MessageService }  from '../../services/message.service';
import { LearningPointsService }  from '../../services/learning-points.service';
import { Common } from '../../services/common';
import { PageService } from '../../services/page.service';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-video-comp',
  templateUrl: 'video.component.html',
  styleUrls: ['./video.component.scss'],
  // changeDetection: ChangeDetectionStrategy.OnPush
  animations: [
    trigger('openClose', [
      state('open', style({
        opacity: 1,
      })),
      state('closed', style({
        opacity: 0,
      })),
      transition('*=>closed',animate(300)),
      transition('*=>open',animate(600)),
    ]),
  ],
})
export class VideoComponent implements ContentComponentInterface, OnDestroy {
  @Input() data: any;
  poster: string;
  sources: Array<any> = [];
  api: VgAPI;
  error: boolean;
  isMobile:boolean = false;
  loaded:boolean = false;

  @Output() callBack: EventEmitter<Object> = new EventEmitter();

  @ViewChild('player', {static: false}) player: HTMLElement; // VgPlayer;

  subscriptions = [];
  
  isFullscreen:boolean = false;
  fn_enter;
  fn_exit;

  constructor(
    public http: HttpClient,
    public messageService: MessageService,
    private pageService: PageService,
    private changeRef: ChangeDetectorRef,
    private learningPointsService: LearningPointsService
    ) {

    this.isMobile = window['isMobile'];

    if (this.pageService.isFullscreen()) this.isFullscreen = true;

    this.subscriptions.push(
      this.pageService.fullscreen.subscribe((val: boolean) => {
        //if (this.api && this.isMobile){
        if (this.isMobile){
          //this.api.fsAPI.toggleFullscreen();
          const p:any = this.player;
          if (val == true){
            this.fn_enter.call(p.nativeElement);
          } else {
            /* fn_exit.call(player); */
          }
          this.isFullscreen = val;
        } 
        else if (!this.isMobile) this.isFullscreen = val;
      })
    );
  }

  ngAfterViewInit(): void {
    const p:any = this.player;
    const player:any = p.nativeElement;

    this.fn_enter = player.requestFullscreen || player.webkitRequestFullscreen || player.webkitEnterFullscreen || player.mozRequestFullScreen || player.oRequestFullscreen || player.msRequestFullscreen;

    this.fn_exit = player.exitFullScreen || player.webkitExitFullScreen || player.webkitCancelFullScreen || player.mozExitFullScreen || player.oExitFullScreen || player.msExitFullScreen;

    let ev = ['fullscreenchange', 'webkitfullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'webkitendfullscreen', 'MSFullscreenChange']

    ev.forEach(e => {
      player.addEventListener(e, (ev) => {
        console.log("fullscreenchange event fired!");
        this.onChangeFullscreen(ev);
      });
    });

    if (this.pageService.isFullscreen()){
      if (this.isMobile){
        const p:any = this.player;
        this.fn_enter.call(p.nativeElement);
      }
    }
  }

  updateSources(data){
    const p:any = this.player;
    const player:HTMLVideoElement = p.nativeElement;
    this.data = data;
    if (window['data_root'] !== undefined){
      player.pause();
      player.querySelectorAll('source').forEach(element => {
        element.remove();
      });
      this.poster = this.data.poster;
      this.sources = this.data.sources;
      this.changeRef.markForCheck();
      player.load();
      player.play();
    } else {
      Common.isFileExist(this.http, this.data.sources[0].src).then(() => {
        this.sources = this.data.sources;
        this.changeRef.markForCheck();
      })  
    }
  }

  onChangeFullscreen(e) {
    if (this.isFullscreen) this.pageService.setFullscreen(false);
  }

  ngOnInit() {
    this.error = false;

    this.updateSources(this.data);

    /* Common.isFileExist(this.http, this.data.sources[0].src).then(() => {
      this.sources = this.data.sources;
      this.startVideo();
    }).catch(() => {
      this.error = true;
      this.callBack.emit({loaded: true});
      this.changeRef.markForCheck();
    }); */

    this.subscriptions.push(
      StudenttextbookDBService.studentTextBook$.subscribe(data => {

        const p:any = this.player;
        const player:any = p.nativeElement;
        
        if (data) {
          console.log(data);
          this.api ? this.api.pause() : player.pause();
        } else {
          console.log(data);
          this.api ? this.api.play() : player.play();
        }
      })
    );

    this.subscriptions.push(
      Common.events.subscribe(data => {

        const p:any = this.player;
        const player:any = p.nativeElement;
        
        if (data == 'VIDEO_PAUSE') {
          console.log(data);
          this.api ? this.api.pause() : player.pause();
        } else if (data == 'VIDEO_PLAY') {
          console.log(data);
          this.api ? this.api.play() : player.play();
        }
      })
    );
  }

  startVideo() {
    //const slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    //const video: HTMLVideoElement = <HTMLVideoElement>document.getElementsByTagName('video')[0];

    /* video.addEventListener('loadeddata', () => {
      video.width = slide_view_div.clientWidth;
      video.height = slide_view_div.clientHeight;
      this.callBack.emit({loaded: true});
    }, false); */
    //this.changeRef.markForCheck();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  duration
  currentTime
  volume
  @Output() getBookMark() {
    return {
      'duration'    : this.duration,
      'currentTime' : this.currentTime,
      'volume'      : this.volume,
    };
  }

  onPlayerReady(api: VgAPI) {
    this.api = api;
    this.api.fsAPI.nativeFullscreen = this.isMobile;
    this.subscriptions.push(this.api.getDefaultMedia().subscriptions.ended.subscribe(() => {
        this.callBack.emit('end');
        /* if (this.api.fsAPI.isFullscreen) {
          this.api.fsAPI.toggleFullscreen();
        } */
        this.markCompleted();
      }
    ));

    this.subscriptions.push(this.api.getDefaultMedia().subscriptions.play.subscribe(() => {
      // if (!this.api.fsAPI.isFullscreen) this.api.fsAPI.toggleFullscreen();
    }));

    this.subscriptions.push(this.api.getDefaultMedia().subscriptions.error.subscribe(() => {
      this.error = true;
      this.callBack.emit({loaded: false});
      this.changeRef.markForCheck();
    }));

    this.subscriptions.push(this.api.getDefaultMedia().subscriptions.loadedData.subscribe(() => {
      this.error = false;
      this.callBack.emit({loaded: true});
      this.changeRef.markForCheck();
    
        // video.width = slide_view_div.clientWidth;
        // video.height = slide_view_div.clientHeight;
        // this.callBack.emit({loaded: true});

    }));

    this.subscriptions.push(this.api.fsAPI.onChangeFullscreen.subscribe((fullScreen)=>{
      //this.isFullscreen = fullScreen;
      console.log("isFullscreen = " + fullScreen);
      //this.isFullscreen = fullScreen;
      //if (fullScreen == false) this.pageService.setFullscreen(fullScreen);
    }));


    this.learningPointsService.addPoints(LearningPointsService.EVENT_ACTIVITY_VIEW);
  }

  private markCompleted() {
  }
  

  lastPos=0;
  timeUpdate($event, player){
    this.currentTime = player.currentTime;
    this.volume = player.volume;
  }
  volumeChange($event, player){
    this.volume = player.volume;
  }
  videoEnded($event){
    this.callBack.emit('end');
    this.markCompleted();
  }
  loadstart($event){
    this.loaded = false;
  }
  playStart($event, player){
    //forse fullscreen
  }
  canplay($event, player){
    this.duration = player.duration;
    this.error = false;
    this.loaded = true;
    this.callBack.emit({loaded: true});
    this.changeRef.markForCheck();
  }
  videoError($event){
    this.loaded = false;
    this.error = true;
    this.callBack.emit({loaded: false});
    this.changeRef.markForCheck();
  }
  fullscreen($event) {
    console.log($event);
  }
}

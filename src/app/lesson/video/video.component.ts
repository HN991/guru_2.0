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
  sources: Array<any> = [];
  api: VgAPI;
  error: boolean;
  isMobile = false;

  @Output() callBack: EventEmitter<Object> = new EventEmitter();

  @ViewChild('player', {static: false}) player: VgPlayer;

  subscriptions = [];
  
  isFullscreen:boolean = false;

  constructor(
    public http: HttpClient,
    public messageService: MessageService,
    private pageService: PageService,
    private changeRef: ChangeDetectorRef,
    private learningPointsService: LearningPointsService
    ) {

    this.isMobile = window['isMobile'];

    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      this.isFullscreen = val;
    }));
  }

  onChangeFullscreen(e) {
    e.preventDefault();

    return false;
  }

  ngOnInit() {
    this.error = false;

    if (window['data_root'] !== undefined){
      this.sources = this.data.sources;
    } else {
      Common.isFileExist(this.http, this.data.sources[0].src).then(() => {
        this.sources = this.data.sources;
        this.changeRef.markForCheck();
      })  
    }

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
        if (data) {
          console.log(data);
          this.api.pause();
        } else {
          console.log(data);
          this.api.play();
        }
      })
    );

    this.subscriptions.push(
      Common.events.subscribe(data => {
        if (data == 'VIDEO_PAUSE') {
          console.log(data);
          this.api.pause();
        } else if (data == 'VIDEO_PLAY') {
          console.log(data);
          this.api.play();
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

  @Output() getBookMark() {
    return {
      'duration'    : this.player.api.duration,
      'currentTime' : this.player.api.currentTime,
      'volume'      : this.player.api.volume,
    };
  }

  onPlayerReady(api: VgAPI) {
    this.api = api;
    this.api.fsAPI.nativeFullscreen = false;
    this.subscriptions.push(this.api.getDefaultMedia().subscriptions.ended.subscribe(
      () => {
        this.callBack.emit('end');
        if (this.api.fsAPI.isFullscreen) {
          this.api.fsAPI.toggleFullscreen();
        }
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


    this.learningPointsService.addPoints(LearningPointsService.EVENT_ACTIVITY_VIEW);
  }

  private markCompleted() {
  }
}

import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef,
  AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';
import { MessageService }  from '../../services/message.service';

import { ContentComponentInterface, ContentDirective, ContentItem }    from '../contents';

import { Script }                       from '../../services/script.service';
import { PageService }                  from '../../services/page.service';
import { LearningPointsService }                  from '../../services/learning-points.service';

import * as jquery from 'jquery';
window['jQuery'] = window['$'] = jquery;

import 'rxjs/Rx';
import 'yuki-createjs';

declare var createjs;
declare var lib;
declare var AdobeAn;
declare var images;
declare var ss;
declare var stage;

@Component({
  selector: 'html5-comp',
  templateUrl: './html5.html',
  styleUrls: ['./html5.scss'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class html5Component implements ContentComponentInterface, AfterViewInit, OnDestroy {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  stage: any;
  error:boolean;

  slide_view_div: HTMLDivElement
  canvas: HTMLCanvasElement
  dom_overlay_container: HTMLDivElement

  lastW = 1
  lastH = 1;
  lastS = 1;
  isResp:boolean = false;
  isScale:boolean = false;
  respDim:string = "both";
  scaleType:number = 1;
  isJS:boolean = true;

  subscriptions = [];
  ifrm:any;
  iWin:any;

  constructor(
    private pageService: PageService,
    public messageService: MessageService,
    private learningPointsService: LearningPointsService,
    private changeRef: ChangeDetectorRef,
    public http: Http,
    public script: Script,
  ) {
    var images = images || {};
    var ss = ss || {};
    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(()=> {
        this.resizeCanvas();
      }, 400);
    }));
    window['playSound'] = function (id, loop) {
      return createjs.Sound.play(id, createjs.Sound.INTERRUPT_EARLY, 0, 0, loop);
    };
  }
  
  ngAfterViewInit() {
    let exportRoot, anim_container, fnStartAnimation;
    this.error = false;

    this.isJS = (this.data.url.substr(-3) == ".js");
    
    // Reading Animator JS files
    if (this.isJS){
      this.script.loadScriptInject(this.data.url, 'html5' + this.data.id)
      .then(data => {

        this.callBack.emit({loaded: true});
        console.log("set loaded");
        
        this.slide_view_div = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
        this.canvas = <HTMLCanvasElement>document.getElementById('html5-canvas');
        const canvas: HTMLCanvasElement = this.canvas ;

        anim_container = document.getElementById('animation_container');
        this.dom_overlay_container = <HTMLDivElement>document.getElementById('dom_overlay_container');

        this.canvas.width = this.slide_view_div.clientWidth - 16;
        this.canvas.height = this.slide_view_div.clientHeight - 32;
        
        const _data = this.data;
        const manifest = lib.properties.manifest;

        window['htmlroot'] = _data.url.substr(0, _data.url.lastIndexOf('/') + 1);

        let len = manifest.length;
        for (let i = 0; i < len; i++) {
          const element: any = manifest[i];

          const x = element.src;
          const s = x.lastIndexOf('/') + 1;
          const e = x.indexOf('?');
          const elemFile = x.substr(s, e > -1 ? e - s : x.length - s);

          if (element.src.indexOf('http') == -1){
            if (elemFile == 'anwidget.js')
              element.src = 'assets/sdk/anwidget.js';
            else if (elemFile == 'css.js')
              element.src = 'assets/sdk/ui/css.js';
            else if (elemFile == 'button.js')
              element.src = 'assets/sdk/ui/button.js';
            else if (elemFile == 'checkbox.js')
              element.src = 'assets/sdk/ui/checkbox.js';
            else if (elemFile == 'combobox.js')
              element.src = 'assets/sdk/ui/combobox.js';
            else if (elemFile == 'textinput.js')
              element.src = 'assets/sdk/ui/textinput.js';
            else if (elemFile == 'video.js')
              element.src = 'assets/sdk/ui/video.js';
            else
              element.src = _data.url.substr(0, _data.url.lastIndexOf('/') + 1) + element.src;
          } else if (element.src.indexOf('jquery') > -1){
            manifest.splice(i, 1);
            i--;
            len--;
          }
        };

        lib.properties.manifest = manifest;

        const xloader = new createjs.LoadQueue(false);
        xloader.installPlugin(createjs.Sound);
        if (lib.properties.manifest.length > 0){
          xloader.addEventListener('fileload', handleFileLoad);
          xloader.addEventListener('complete', (evt) => this.handleComplete(evt));
          //this.callBack.emit({loaded: true});    
          //this.changeRef.markForCheck();
          xloader.loadManifest(lib.properties.manifest);
        } else {
          this.handleComplete();
          //this.callBack.emit({loaded: true});
          //this.changeRef.markForCheck(); 
        }

        function handleFileLoad(evt) {
          if (evt.item.type == 'image') { images[evt.item.id] = evt.result; }
        }
        this.learningPointsService.addPoints(LearningPointsService.EVENT_ACTIVITY_VIEW);
      })
      .catch((e)=>{
        console.log(e);
        this.error = true;
        this.callBack.emit({loaded: true});
        console.log("set loaded");
        this.changeRef.markForCheck();
      });
    } else {
      this.ifrm = <HTMLIFrameElement>document.getElementById('external_container');
      this.ifrm.src = this.data.url;
      this.ifrm.onload = () => {
        this.callBack.emit({loaded: true});
        console.log("set loaded");
        this.changeRef.markForCheck();

        this.iWin = this.ifrm.contentWindow;
        //let iDom = this.getIframeWindow(ifrm);
        setTimeout(() => {
          this.iWin.load();
          let containDiv = this.iWin.document.getElementById('containDiv');
          //containDiv.style.height = ( (this.ifrm.clientHeight - 70) ) + "px"; 
          //containDiv.style.width  = ( (this.ifrm.clientHeight * 1.667) - 20 ) + "px"; 
          containDiv.style.position = 'absolute';
          containDiv.style.margin = 'auto';
          containDiv.style.left = '0';
          containDiv.style.right = '0';
          containDiv.style.top = '0';
          containDiv.style.bottom = '0';
          this.resizeCanvas();
        });
      }
      this.changeRef.markForCheck();
    }
  }

   getIframeWindow(iframe_object) {
    var doc;
  
    if (iframe_object.contentWindow) {
      return iframe_object.contentWindow;
    }
  
    if (iframe_object.window) {
      return iframe_object.window;
    } 
  
    if (!doc && iframe_object.contentDocument) {
      doc = iframe_object.contentDocument;
    } 
  
    if (!doc && iframe_object.document) {
      doc = iframe_object.document;
    }
  
    if (doc && doc.defaultView) {
     return doc.defaultView;
    }
  
    if (doc && doc.parentWindow) {
      return doc.parentWindow;
    }
  
    return undefined;
  }

  handleComplete(evt = null) {
    console.log('complete');

    this.callBack.emit({loaded: true});
    console.log("set loaded");
    this.changeRef.markForCheck();

    if (evt != null){
      let queue, ssMetadata;
      queue = evt.target;
      ssMetadata = lib.ssMetadata;
      for (let i = 0; i < ssMetadata.length; i++) {
        ss[ssMetadata[i].name] = new createjs.SpriteSheet( {'images': [queue.getResult(ssMetadata[i].name)], 'frames': ssMetadata[i].frames} );
      }
    }

    const func = eval('lib.' + this.data.call);
    let exportRoot = new func();
    stage = new createjs.Stage(this.canvas);
    this.stage = stage;
    stage.addChild(exportRoot);

    this.makeResponsive(true, 'both', false, 1);

    window.addEventListener('resize', () => {
      this.resizeCanvas();
    });

    this.changeRef.markForCheck();

    //Registers the "tick" event listener.
    createjs.Ticker.setFPS(lib.properties.fps);
    createjs.Ticker.addEventListener('tick', stage);
  }

  makeResponsive(isResp, respDim, isScale, scaleType) {
    this.isResp = isResp;
    this.respDim = respDim;
    this.isScale = isScale;
    this.scaleType = scaleType;
    this.resizeCanvas();
  }

  resizeCanvas() {
    try {
      if (this.isJS){
        if (typeof(lib) == 'undefined' && !this.slide_view_div) return;
        const w = lib.properties.width - 16, h = lib.properties.height - 32;
        const iw = this.slide_view_div.clientWidth - 16, ih = this.slide_view_div.clientHeight - 32;
        let pRatio = window.devicePixelRatio || 1, xRatio = iw / w, yRatio = ih / h, sRatio = 1;
        if (this.isResp) {
          if ((this.respDim == 'width' && this.lastW == iw) || (this.respDim == 'height' && this.lastH == ih)) {
            sRatio = this.lastS;
          }
          else if (!this.isScale) {
            if (iw < w || ih < h)
              sRatio = Math.min(xRatio, yRatio);
          }
          else if (this.scaleType == 1) {
            sRatio = Math.min(xRatio, yRatio);
          }
          else if (this.scaleType == 2) {
            sRatio = Math.max(xRatio, yRatio);
          }
        }
        this.canvas.width = w * pRatio * sRatio;
        this.canvas.height = (h * pRatio * sRatio) - 4;
        this.canvas.style.width = this.dom_overlay_container.style.width = w * sRatio + 'px';
        this.canvas.style.height = this.dom_overlay_container.style.height = h * sRatio + 'px';
        if (stage) {
          stage.scaleX = pRatio * sRatio;
          stage.scaleY = pRatio * sRatio;
        }
        this.lastW = iw; this.lastH = ih; this.lastS = sRatio;
        this.changeRef.markForCheck();
      } else {
        let containDiv = this.iWin.document.getElementById('containDiv');
        if (this.ifrm.clientHeight < this.ifrm.clientWidth){
          containDiv.style.width = ( (this.ifrm.clientWidth - 70) ) + "px";
          containDiv.style.height  = ( (this.ifrm.clientWidth * 0.6) - 100 ) + "px";
        } else {
          containDiv.style.height = ( (this.ifrm.clientHeight - 70) ) + "px";
          containDiv.style.width  = ( (this.ifrm.clientHeight * 1.667) - 100 ) + "px";
        }
        this.iWin.load();
        this.changeRef.markForCheck();
      }
    } catch (error) {
    }
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
    window['playSound'] = undefined;

    if (this.isJS){
      //window.removeEventListener('resize');
      try { createjs.Sound.removeAllEventListeners(); } catch (error) {}
      try { createjs.Sound.removeAllSounds(); } catch (error) {}
      this.script.removeScript('html5' + this.data.id);
      try {
        this.stage.enableDOMEvents(false);
        this.stage.removeAllEventListeners();
        createjs.Ticker.removeEventListener('tick', this.stage);
        lib.properties.manifest.forEach(element => {
          this.script.removeReference(element.src);
        });
      } catch (error) {
      }

  }
    this.data = undefined;
    this.callBack = new EventEmitter();
    this.stage = undefined;

    try {
      const context: CanvasRenderingContext2D = this.canvas.getContext('2d');
      context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.dom_overlay_container.innerHTML = "";
    } catch (error) {
    }

    try {
      let videos: any = document.getElementsByTagName("video");
      Array.from(videos).forEach((element:any) => {
        if (element.id.indexOf("vid_") > -1){
          try { if (element.parentNode) element.parentNode.removeChild(element); } catch (error) {}
        }
      });
    } catch (error) {
    }

    this.slide_view_div = undefined;
    this.canvas = undefined;
    this.dom_overlay_container = undefined;

    this.lastW = 1
    this.lastH = 1;
    this.lastS = 1;
    this.isResp = false;
    this.isScale = false;
    this.respDim = "both";
    this.scaleType = 1;
  }
}
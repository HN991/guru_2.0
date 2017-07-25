import { Component, Input, Output, EventEmitter,
  AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { ContentComponentInterface, ContentDirective, ContentItem }    from '../contents';

import { Script }                       from '../../services/script.service';
import { PageService }                  from '../../services/page.service';

import * as $ from 'jquery';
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
  styleUrls: ['./html5.scss']
})
export class html5Component implements ContentComponentInterface, AfterViewInit, OnDestroy {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  stage: any;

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

  constructor(
      public http: Http, 
      private pageService: PageService,
      public script: Script) {

    var images = images || {};
    var ss = ss || {};

    this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(()=> {
        this.resizeCanvas();
      }, 400);
    });
  }
  ngAfterViewInit() {
    let exportRoot, anim_container, fnStartAnimation;

    const slide_view_div: HTMLDivElement = this.slide_view_div = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    const canvas: HTMLCanvasElement = this.canvas = <HTMLCanvasElement>document.getElementById('html5-canvas');

    anim_container = document.getElementById('animation_container');
    this.dom_overlay_container = <HTMLDivElement>document.getElementById('dom_overlay_container');

    this.canvas.width = slide_view_div.clientWidth - 16;
    this.canvas.height = slide_view_div.clientHeight - 16;

    this.script.loadScriptInject(this.data.url, 'html5' + this.data.id).then(data => {
      const _t = this;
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

      const loader = new createjs.LoadQueue(false);
      loader.installPlugin(createjs.Sound);
      if (lib.properties.manifest.length > 0){
        loader.addEventListener('fileload', handleFileLoad);
        loader.addEventListener('complete', (evt) => this.handleComplete(evt));
        loader.loadManifest(lib.properties.manifest);
      } else {
        this.handleComplete();
      }
      _t.callBack.emit({loaded: true});

      function handleFileLoad(evt) {
        if (evt.item.type == 'image') { images[evt.item.id] = evt.result; }
      }
      
      window['playSound'] = function (id, loop) {
        return createjs.Sound.play(id, createjs.Sound.INTERRUPT_EARLY, 0, 0, loop);
      };

    });
  }

  handleComplete(evt = null) {
    console.log('complete');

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
    //Registers the "tick" event listener.
    createjs.Ticker.setFPS(lib.properties.fps);
    createjs.Ticker.addEventListener('tick', stage);

    window.addEventListener('resize', () => {
      this.resizeCanvas();
    });

    this.makeResponsive(true, 'both', false, 1);
  }

  makeResponsive(isResp, respDim, isScale, scaleType) {
    this.isResp = isResp;
    this.respDim = respDim;
    this.isScale = isScale;
    this.scaleType = scaleType;
    this.resizeCanvas();

  }

  resizeCanvas() {
    const w = lib.properties.width - 16, h = lib.properties.height - 16;
    const iw = this.slide_view_div.clientWidth - 16, ih = this.slide_view_div.clientHeight - 16;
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
    stage.scaleX = pRatio * sRatio;
    stage.scaleY = pRatio * sRatio;
    this.lastW = iw; this.lastH = ih; this.lastS = sRatio;
  }

  ngOnDestroy() {
    createjs.Sound.removeAllEventListeners();
    createjs.Sound.removeAllSounds();
    this.script.removeScript('html5' + this.data.id);
    this.stage.enableDOMEvents(false);
    this.stage.removeAllEventListeners();
    createjs.Ticker.removeEventListener('tick', this.stage);
    lib.properties.manifest.forEach(element => {
      this.script.removeReference(element.src);
    });
  }


  @Output() getBookMark(){
    return {
      'data'    : this.data,
    };
  }
}

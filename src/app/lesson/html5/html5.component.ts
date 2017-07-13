import { Component, Input, Output, EventEmitter,
  AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { ContentComponentInterface, ContentDirective, ContentItem }    from '../contents';

import { Script }                       from '../../services/script.service';

import * as $ from 'jquery';
import 'rxjs/Rx';
import 'yuki-createjs';
//import 'createjs-easeljs';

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
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  stage:any;

  constructor(public http:Http, public script:Script){ 
    var images = images||{};
    var ss = ss||{}
  }
  ngAfterViewInit() {
    var exportRoot, anim_container, dom_overlay_container, fnStartAnimation;

    var slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    var canvas: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('html5-canvas');
    
	  anim_container = document.getElementById("animation_container");
	  dom_overlay_container = document.getElementById("dom_overlay_container");

    canvas.width = slide_view_div.clientWidth;
    canvas.height = slide_view_div.clientHeight-4;

    this.script.loadScriptInject(this.data.url, "html5"+this.data.id).then(data => {
      //var lib:any = data;
      var _t = this;
      var _data = this.data;
      let manifest = lib.properties.manifest;

      window['htmlroot'] = _data.url.substr(0, _data.url.lastIndexOf('/')+1);

      let len = manifest.length;
      for(let i=0; i < len; i++) {
        let element:any = manifest[i];

        let x = element.src;
        let s = x.lastIndexOf("/")+1;
        let e = x.indexOf("?");
        let elemFile = x.substr(s, e>-1 ? e-s: x.length-s);

        if (element.src.indexOf("http") == -1){
          if (elemFile == "anwidget.js")
            element.src = "assets/sdk/anwidget.js";
          else if (elemFile == "css.js")
            element.src = "assets/sdk/ui/css.js";
          else if (elemFile == "button.js")
            element.src = "assets/sdk/ui/button.js";
          else if (elemFile == "checkbox.js")
            element.src = "assets/sdk/ui/checkbox.js";
          else if (elemFile == "combobox.js")
            element.src = "assets/sdk/ui/combobox.js";
          else if (elemFile == "textinput.js")
            element.src = "assets/sdk/ui/textinput.js";
          else if (elemFile == "video.js")
            element.src = "assets/sdk/ui/video.js";
          else 
            element.src = _data.url.substr(0, _data.url.lastIndexOf('/')+1) + element.src;
        } else if (element.src.indexOf("jquery") > -1){
          manifest.splice(i,1);
          i--;
          len--;
        }
      };
 
      lib.properties.manifest = manifest;

      var loader = new createjs.LoadQueue(false);
      loader.installPlugin(createjs.Sound);
      if (lib.properties.manifest.length > 0){
        loader.addEventListener("fileload", handleFileLoad);
        loader.addEventListener("complete", handleComplete);
        loader.loadManifest(lib.properties.manifest);
      } else {
        handleComplete();
      }
      _t.callBack.emit({loaded:true});
      
      function handleFileLoad(evt) {	
        if (evt.item.type == "image") { images[evt.item.id] = evt.result; }	
      }
      function handleComplete(evt = null) {
        console.log("complete");
        
        if (evt != null){
          var queue, ssMetadata;
          queue = evt.target;
          ssMetadata = lib.ssMetadata;
          for(let i=0; i<ssMetadata.length; i++) {
            ss[ssMetadata[i].name] = new createjs.SpriteSheet( {"images": [queue.getResult(ssMetadata[i].name)], "frames": ssMetadata[i].frames} )
          }
        }
        
        let func = eval("lib."+_data.call);
        exportRoot = new func();
        stage = new createjs.Stage(canvas);
        _t.stage = stage;
        stage.addChild(exportRoot);	
        //Registers the "tick" event listener.
        createjs.Ticker.setFPS(lib.properties.fps);
        createjs.Ticker.addEventListener("tick", stage);
        
        function makeResponsive(isResp, respDim, isScale, scaleType) {
          let lastW, lastH, lastS=1;		
          window.addEventListener('resize', resizeCanvas);		
          resizeCanvas();		
          function resizeCanvas() {
            var w = lib.properties.width, h = lib.properties.height;			
            var iw = slide_view_div.clientWidth, ih=slide_view_div.clientHeight;			
            var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
            if(isResp) {                
              if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
                sRatio = lastS;                
              }				
              else if(!isScale) {					
                if(iw<w || ih<h)						
                  sRatio = Math.min(xRatio, yRatio);				
              }				
              else if(scaleType==1) {					
                sRatio = Math.min(xRatio, yRatio);				
              }				
              else if(scaleType==2) {					
                sRatio = Math.max(xRatio, yRatio);				
              }			
            }			
            canvas.width = w*pRatio*sRatio;			
            canvas.height = (h*pRatio*sRatio)-4;
            canvas.style.width = dom_overlay_container.style.width = w*sRatio+'px';				
            canvas.style.height = dom_overlay_container.style.height = h*sRatio+'px';
            stage.scaleX = pRatio*sRatio;			
            stage.scaleY = pRatio*sRatio;			
            lastW = iw; lastH = ih; lastS = sRatio;		
          }
        }
        makeResponsive(true,'both',false,1);
      }

      window['playSound']=function (id, loop) {
        return createjs.Sound.play(id, createjs.Sound.INTERRUPT_EARLY, 0, 0, loop);
      }

    })
  }

  ngOnDestroy() {
    createjs.Sound.removeAllEventListeners();
    createjs.Sound.removeAllSounds();
    this.script.removeScript("html5"+this.data.id);
    this.stage.enableDOMEvents(false);
    this.stage.removeAllEventListeners();
    createjs.Ticker.removeEventListener("tick", this.stage);
    lib.properties.manifest.forEach(element => {
      this.script.removeReference(element.src);
    });
  }

  
  @Output() getBookMark(){
    return {
      "data"    :this.data,
    };
  }
}

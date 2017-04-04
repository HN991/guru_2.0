import { Component, Input,
  AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { ContentComponentInterface, ContentDirective, ContentItem }    from '../contents';

import { Script }                       from '../../services/script.service';

import 'rxjs/Rx';
import 'yuki-createjs'

declare var createjs;
declare var lib;

@Component({
  template: `<canvas id="html5-canvas"></canvas>`
})
export class html5Component implements ContentComponentInterface, AfterViewInit, OnDestroy {
  @Input() data: any;

  constructor(public http:Http, public script:Script){ 
  }
  ngAfterViewInit() {
    let slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    let canvas: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('html5-canvas');
    canvas.width = slide_view_div.clientWidth;
    canvas.height = slide_view_div.clientHeight;

    this.script.loadScriptInject(this.data.url, "html5"+this.data.id).then(data => {
      //var lib:any = data;
      let canvas = document.getElementById("html5-canvas");
      let func = eval("lib."+this.data.call);
      let exportRoot = new func();
      let stage = new createjs.Stage(canvas);
      stage.addChild(exportRoot);	
      //Registers the "tick" event listener.
      createjs.Ticker.setFPS(lib.properties.fps);
      createjs.Ticker.addEventListener("tick", stage);
    })
  }

  ngOnDestroy() {
    this.script.removeScript("html5"+this.data.id);
  }
}

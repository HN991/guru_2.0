import { Component, Input,
  AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { ContentComponentInterface, ContentDirective, ContentItem }    from '../contents';

import 'rxjs/Rx';

@Component({
  template: `<canvas id="image-canvas" width="500" height="500" style="display: block;"></canvas>`
})
export class ImageComponent implements ContentComponentInterface, AfterViewInit, OnDestroy {
  @Input() data: any;

  constructor(public http:Http){ 
  }

  ngAfterViewInit() {
    let slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    let canvas: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('image-canvas');
    canvas.width = slide_view_div.clientWidth;
    canvas.height = slide_view_div.clientHeight;
    
    let context:CanvasRenderingContext2D = canvas.getContext('2d');

    let imageObj = new Image();
    imageObj.onload = () => {
      let wrh = imageObj.width / imageObj.height;
      let newWidth = canvas.width;
      let newHeight = newWidth / wrh;
      if (newHeight > canvas.height) {
          newHeight = canvas.height;
          newWidth = newHeight*wrh;
      }
      let _x = (canvas.width-newWidth)/2;
      let _y = (canvas.height-newHeight)/2;
      context.drawImage(imageObj, _x, _y, newWidth , newHeight);
    };
    imageObj.src = this.data.url;
  }

  ngOnDestroy() {
  }
}

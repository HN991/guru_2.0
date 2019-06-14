import { Component, Input, Output, EventEmitter,
  AfterViewInit, OnDestroy, ViewChild, ElementRef, OnInit } from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { ContentComponentInterface, ContentDirective, ContentItem }    from '../contents';

import 'rxjs/Rx';

@Component({
  template: `<canvas id="image-canvas" width="500" height="500" style="display: block;"></canvas>`
})
export class ImageComponent implements ContentComponentInterface, AfterViewInit, OnDestroy, OnInit {
  @Input() data: any;
  imageObj = new Image();
  @Output() callBack: EventEmitter<Object> = new EventEmitter();

  constructor(public http: Http) {
  }

  ngOnInit() {
    // this.drawImage();
  }

  ngAfterViewInit() {
    this.drawImage();
  }

  drawImage() {
    const slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    const canvas: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('image-canvas');
    canvas.width = slide_view_div.clientWidth;
    canvas.height = slide_view_div.clientHeight;
    slide_view_div.addEventListener('resize', function() {
      console.log('resized');
    });

    const context: CanvasRenderingContext2D = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);

    const _t = this;

    this.imageObj.onload = () => {
      this.data.loaded = true;
      const wrh = this.imageObj.width / this.imageObj.height;
      let newWidth = canvas.width;
      let newHeight = newWidth / wrh;
      if (newHeight > canvas.height) {
          newHeight = canvas.height;
          newWidth = newHeight * wrh;
      }
      const _x = (canvas.width - newWidth) / 2;
      const _y = (canvas.height - newHeight) / 2;
      context.drawImage(this.imageObj, _x, _y, newWidth, newHeight);

      _t.callBack.emit({loaded: true});
    };
    this.imageObj.src = this.data.url;
  }

  ngOnDestroy() {
  }


  @Output() getBookMark() {
    return {
      'data'    : this.data,
    };
  }
}

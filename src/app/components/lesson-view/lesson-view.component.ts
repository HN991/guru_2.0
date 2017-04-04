import { Component, Input, ComponentFactoryResolver, AfterViewInit, ViewChild, OnChanges } from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { HeaderComponentSettings }      from '../header/header.component';

import { ContentComponentInterface, ContentDirective, ContentItem }    from '../contents';

import { html5Component }               from '../html5/html5.component';
import { ImageComponent }               from '../image/image.component';
import { VideoComponent }               from '../video/video.component';

@Component({
  selector: 'lesson-view-comp',
  templateUrl: './lesson-view.html',
  styleUrls: ['./lesson-view.css']
})
export class LessonViewComponent {
  data:any = {};
  @Input() id:any;
  @Input() path:any;

  constructor(private http:Http, private _componentFactoryResolver: ComponentFactoryResolver, 
                private hcs:HeaderComponentSettings){
  }

  ngOnChanges() {
    this.hcs.updateSettings("showBack", true);
  }

  ngAfterViewInit() {
    this.http.get("assets/"+this.path+"/descriptor.json").toPromise().then(response => {
      this.data = response.json();
      this.data.currentSlide = 0;
      this.startSlides();
    });
  }

  startSlides(){
    let slide = this.data.slides[this.data.currentSlide];
    switch(slide.type){
      case "image":
        this.loadComponent(new ContentItem(ImageComponent, {url: "assets/"+this.path+"/"+slide.data.url}));
        break;
      case "video":
        let sources = [];
        slide.data.forEach(element => {
          let elem = Object.assign({}, element);
          elem.src = "assets/"+this.path+"/"+elem.src;
          sources.push(elem);
        });
        this.loadComponent(new ContentItem(VideoComponent, {sources: sources}));
        break;
      case "activity":
        this.loadComponent(new ContentItem(html5Component, {url: "assets/"+this.path+"/"+slide.data.url, id: slide.data.id, call: slide.data.call}));
        break;
    }
  }

  nextSlide(){
    if (this.data.currentSlide+1 >= this.data.slides.length) return;
    this.data.currentSlide++;
    this.startSlides();
  }


  PreviousSlide(){
    if (this.data.currentSlide <= 0) return;
    this.data.currentSlide--;
    this.startSlides();
  }

  @ViewChild(ContentDirective) ContetnHost: ContentDirective;
  loadComponent(item:ContentItem) {
    let componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    let viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    let componentRef = viewContainerRef.createComponent(componentFactory);
    (<ContentComponentInterface>componentRef.instance).data = item.data;
  }
  
}
import { Component, Input, Output, EventEmitter, 
         ComponentFactoryResolver, AfterViewInit, 
         ViewChild, OnChanges }         from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
         
import { Headers, Http }                from '@angular/http';
import { DB }                           from '../services/db.service';
import { ContentComponentInterface, ContentDirective, 
         ContentItem }                  from './contents';
import { html5Component }               from './html5/html5.component';
import { ImageComponent }               from './image/image.component';
import { VideoComponent }               from './video/video.component';


@Component({
  selector: 'app-view',
  styleUrls: ['./view.component.scss'],
  templateUrl:'./view.component.html'
})
export class ViewComponent implements AfterViewInit {
  @Input() data:any = {};
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  @Input() loaded:boolean = false;
  currentModule;
  
  private currentComponent:any;

  canGoPrevious:boolean = false;
  canGoNext:boolean = false;;

  constructor(private http:Http,
    private db:DB, 
    private _componentFactoryResolver: ComponentFactoryResolver,
    private route: ActivatedRoute,
    private router: Router){}

  ngOnInit() {
    this.route.params.subscribe((value:Params)=>{
        this.data.currentSlide = 0;
        this.data.path = "assets/data/"+value.chapter+"/"+value.unit+"/"+value.id+"/";
        this.db.getLessonById(value.chapter, value.unit, value.id).then(data => {
          this.data.lesson = data
          this.startSlides();
        });
    });
  }

  ngOnChanges() {
    //this.hcs.updateSettings("showBack", true);
  }

  ngAfterViewInit() {
    //this.http.get("assets/"+this.data.path+"/descriptor.json").toPromise().then(response => {
      //this.data = response.json();
      /*this.data.currentSlide = 0;
      this.data.path = "assets/data/"+this.data.chapterid+"/"+this.data.unitid+"/"+this.data.lessonid+"/";
      this.db.getLessonById(this.data.chapterid,this.data.unitid,this.data.lessonid).then(lesson => {
        this.data.lesson = lesson;
        this.startSlides();
      });*/
    //});
  }

  startSlides(){
    let slide = this.data.lesson.content[this.data.currentSlide];
    this.canGoNext = this.data.currentSlide < this.data.lesson.content.length-1;
    this.canGoPrevious = this.data.currentSlide > 0; 
    switch(slide.type){
      case "image":
        this.currentModule = this.loadComponent(new ContentItem(ImageComponent, {url: this.data.path+slide.data.url}));
        break;
      case "video":
        let sources = [];
        slide.data.url.forEach(element => {
          let elem = Object.assign({}, element);
          elem.src = this.data.path+elem.src;
          sources.push(elem);
        });
        this.currentModule = this.loadComponent(new ContentItem(VideoComponent, {sources: sources}));
        break;
      case "activity":
        this.currentModule = this.loadComponent(new ContentItem(html5Component, {path: this.data.path, url: this.data.path+slide.data.url, id: slide.data.id, call: slide.data.call}));
        break;
    }
    this.callBack.emit(["modulename", slide.name]);
  }

  nextSlide(){
    if (this.data.currentSlide+1 >= this.data.lesson.content.length) return;
    this.canGoNext = true;
    this.data.currentSlide++;
    this.startSlides();
  }

  PreviousSlide(){
    if (this.data.currentSlide <= 0) return;
    this.canGoPrevious = true;
    this.data.currentSlide--;
    this.startSlides();
  }

  @ViewChild(ContentDirective) ContetnHost: ContentDirective;
  loadComponent(item:ContentItem) {
    let componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    let viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    let componentRef = viewContainerRef.createComponent(componentFactory);
    let ref:any = (<ContentComponentInterface>componentRef.instance)
    this.currentComponent = ref;
    ref.data = item.data;
    this.loaded = false;
    ref.callBack.subscribe((_data)=>{this.viewCallBack(_data)});
  }

  viewCallBack(_data){
    if (_data == "next" || _data == "end"){
      this.nextSlide();
    } else {
      this.loaded = (_data && _data.loaded); 
    }   
  }

  @Output() getBookMark(){
    let r = this.currentComponent.getBookMark();
    r.chapterId = this.data.chapterid;
    r.unitId = this.data.unitid;
    r.lessonId = this.data.lessonid;
    r.currentSlide = this.data.currentSlide;

    let slide = this.data.lesson.content[this.data.currentSlide];
    r.name = slide.name;

    return r;
  }
  
}
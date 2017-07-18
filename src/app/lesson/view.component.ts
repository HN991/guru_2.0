import { Component, Input, Output, EventEmitter,
         ComponentFactoryResolver, AfterViewInit,
         ViewChild, OnChanges }         from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { Location } from '@angular/common';

import { Headers, Http }                from '@angular/http';
import { ContentComponentInterface, ContentDirective,
         ContentItem }                  from './contents';
import { html5Component }               from './html5/html5.component';
import { ImageComponent }               from './image/image.component';
import { VideoComponent }               from './video/video.component';

import { McqComponent }                 from './activities/mcq/mcq.component';

import { PageService }                  from '../services/page.service';
import { BookmarkService }              from '../components/bookmarks/service/bookmark.service';
import { DB }                           from '../services/db.service';
import { QuestionBankDBService }        from '../services/questionbank.dbservice.service';

import { MdDialog, MdDialogRef }        from '@angular/material';
import { EndComponent }                 from './dialogs/end/end.component';

import { AdaptiveLearningService }      from '../services/adaptive-learning.service';
import { DragAndDropComponent }         from './activities/drag-and-drop/drag-and-drop.component';
<<<<<<< HEAD
import { YesNoComponent }         from './activities/yes-no/yes-no.component';
=======
import { AcceloComponent } from './activities/accelo/accelo.component';


>>>>>>> bb4fee4a01c07dfe13b559da8e1dda7316d1bb04
@Component({
  selector: 'app-view',
  styleUrls: ['./view.component.scss'],
  templateUrl: './view.component.html'
})
export class ViewComponent implements AfterViewInit {
  loaded = false;
  currentModule;
<<<<<<< HEAD
  
  private currentComponent:any;
  private componentRef:any;
=======
>>>>>>> bb4fee4a01c07dfe13b559da8e1dda7316d1bb04

  private currentComponent: any;

  canGoPrevious = false;
  canGoNext = false;

  currentSlide = 0;
  path = '';
  lesson: any = false;
  slide: any = false;
  tmpUrl: string;

  c_chapter: number;
  c_unit: number;
  c_lesson: number;

  adaptive = false;
  inAdaptiveSession = false;

  isFullscreen = false;
  fsIcon = 'fullscreen';

  constructor(private http: Http,
    private db: DB,
    private questionBankService: QuestionBankDBService,
    private _componentFactoryResolver: ComponentFactoryResolver,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService,
    private bookmarkService: BookmarkService,
    private location: Location,
    private dialog: MdDialog,
    private adaptiveService: AdaptiveLearningService,
    ){}

  ngOnInit() {
    this.route.params.subscribe((value: Params) => {
        this.currentSlide = 0;
        this.tmpUrl = `${value.chapter}/${value.unit}/${value.id}/`;
        this.path = `assets/data/${this.tmpUrl}`;
        this.c_chapter  = value.chapter;
        this.c_unit     = value.unit;
        this.c_lesson   = value.id;
        this.db.getLessonById(value.chapter, value.unit, value.id).then(data => {
          this.lesson = data;
          if (value.slide) this.currentSlide = value.slide;
          this.startSlides();
        });
    });
  }

  ngOnChanges() {
  }

  ngAfterViewInit() {
    this.adaptiveService.test();
    this.toggleFullscreen();
  }

  createBreadCrumb(){
    const bc = [];
    this.db.getChapterById(this.c_chapter).then((c: any) => {
      bc.push ( {name: c.name, url: `/chapter/${c.id}`} );
      this.db.getUnitById(this.c_chapter, this.c_unit).then((u: any) => {
        bc.push ({name: u.name, url: `/unit/${c.id}/${u.id}`});
        this.db.getLessonById(this.c_chapter, this.c_unit, this.c_lesson).then((l: any) => {
          const slide = this.lesson.content[this.currentSlide];
          bc.push ({name: l.name, url: `${c.id}/${u.id}/${l.id}`});
          //bc.push ({name: slide.name, url: `${c.id}/${u.id}/${l.id}/${slide.id}`});
          this.pageService.updatePageBreadCrumb(bc);
        });
      });
    });
  }

  startSlides(){
    this.slide = this.lesson.content[this.currentSlide];
    let slide = this.slide;

    this.createBreadCrumb();

    this.adaptive = slide.adaptive || false;

    this.bookmarkService.setData({
      type: 'lesson',
      url: `lesson/${this.tmpUrl}`,
      slide: this.currentSlide
    }, slide.name);

    this.canGoNext = this.currentSlide < this.lesson.content.length - 1;
    this.canGoPrevious = this.currentSlide > 0;
    switch (slide.type){
      case 'image':
        this.currentModule = this.loadComponent(new ContentItem(ImageComponent, {url: this.path + slide.data.url}));
        break;
      case 'video':
        const sources = [];
        slide.data.url.forEach(element => {
          const elem = Object.assign({}, element);
          elem.src = this.path + elem.src;
          sources.push(elem);
        });
        this.currentModule = this.loadComponent(new ContentItem(VideoComponent, {sources: sources}));
        break;
      case 'activity':
        this.currentModule = this.loadComponent(new ContentItem(html5Component, {path: this.path, url: this.path + slide.data.url, id: slide.data.id, call: slide.data.call}));
        break;
    }
  }

  nextSlide(){
    if (this.inAdaptiveSession) return;
    if (this.adaptive){
      console.log('Found adaptive');
      this.questionBankService.find(this.c_chapter, this.c_unit, this.c_lesson, this.currentSlide + 1).then((res: any) => {
        console.log(res);

        const quizes = res.docs;

        if (quizes.length > 0){

        //pick a random one
<<<<<<< HEAD
        let quiz:any= quizes[ Math.floor(quizes.length * Math.random()) ];

        if (quiz.qtype == "mcq"){
          this.currentModule = this.loadComponent(new ContentItem(McqComponent, quiz)); 
        } else if (quiz.qtype == "dnd"){
          this.currentModule = this.loadComponent(new ContentItem(DragAndDropComponent, quiz.data));
        }else if (quiz.qtype == "yesno"){
          this.currentModule = this.loadComponent(new ContentItem(YesNoComponent, quiz.data));
=======
        const quiz = quizes[ Math.floor(quizes.length * Math.random()) ];

        if (quiz.qtype == 'mcq'){
          this.currentModule = this.loadComponent(new ContentItem(McqComponent, quiz));
        } else if (quiz.qtype == 'dnd'){
          this.currentModule = this.loadComponent(new ContentItem(DragAndDropComponent, {}));
        } else if (quiz.qtype == 'accelo'){
          this.currentModule = this.loadComponent(new ContentItem(AcceloComponent, quiz));
>>>>>>> bb4fee4a01c07dfe13b559da8e1dda7316d1bb04
        }

        this.adaptive = false;
        this.inAdaptiveSession = true;

        } else {
          this.nextSlide();
          this.adaptive = false;
          this.inAdaptiveSession = false;
        }
      });

      return;
    }
    if (this.currentSlide + 1 >= this.lesson.content.length) return;
    this.canGoNext = true;
    this.currentSlide++;
    this.startSlides();
  }

  PreviousSlide(){
    if (this.currentSlide <= 0) return;
    this.canGoPrevious = true;
    this.currentSlide--;
    this.startSlides();
  }

  gotoSlide(id){
    if (id < 0 || id > this.lesson.content.length) return;
    if (this.currentSlide > 0) this.canGoPrevious = true;
    if (this.currentSlide < this.lesson.content.length) this.canGoNext = true;
    this.currentSlide = id;
    this.startSlides();
  }

  @ViewChild(ContentDirective) ContetnHost: ContentDirective;
<<<<<<< HEAD
  loadComponent(item:ContentItem) {
    let componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    let viewContainerRef = this.ContetnHost.viewContainerRef;
    if (this.componentRef) this.componentRef.destroy();
    viewContainerRef.clear();
    this.componentRef = viewContainerRef.createComponent(componentFactory);
    let ref:any = (<ContentComponentInterface>this.componentRef.instance)
=======
  loadComponent(item: ContentItem) {
    const componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    const viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    const componentRef = viewContainerRef.createComponent(componentFactory);
    const ref: any = (<ContentComponentInterface>componentRef.instance);
>>>>>>> bb4fee4a01c07dfe13b559da8e1dda7316d1bb04
    this.currentComponent = ref;
    ref.data = item.data;
    this.loaded = false;
    ref.callBack.subscribe((_data) => {this.viewCallBack(_data); });
  }

  viewCallBack(_data){
    if (_data == 'next'){
      this.nextSlide();
    } else if (_data == 'end'){
      if (_data == 'end' && this.currentSlide == this.lesson.content.length - 1){
        const dialogRef = this.dialog.open(EndComponent);
        dialogRef.componentInstance.chapter = this.c_chapter;
        dialogRef.componentInstance.unit = this.c_unit;
        dialogRef.componentInstance.lesson = this.c_lesson;
        dialogRef.afterClosed().subscribe(val => {
          if (val) {
            this.router.navigate([val]);
          }
        });
      } else {
        this.nextSlide();
      }
    } else if (_data.adaptive && _data.result == true) {
      this.inAdaptiveSession = false;
      this.nextSlide();
    } else if (_data.adaptive && _data.result == false) {
      this.inAdaptiveSession = false;
      this.gotoSlide(this.currentSlide);
    } else {
      this.loaded = (_data && _data.loaded);
    }
  }

  toggleFullscreen(){
    this.isFullscreen = !this.isFullscreen;
    this.pageService.fullscreen.emit(this.isFullscreen);
    this.fsIcon = this.isFullscreen ? 'fullscreen_exit' : 'fullscreen';
  }
}
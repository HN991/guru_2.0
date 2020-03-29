import { Component, Input, Output, EventEmitter,
         ChangeDetectionStrategy, ChangeDetectorRef,
         ComponentFactoryResolver, AfterViewInit,
         ViewChild, OnChanges } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { ContentComponentInterface, ContentDirective, ContentItem } from './contents';
import { html5Component } from './html5/html5.component';
import { ImageComponent } from './image/image.component';
import { VideoComponent } from './video/video.component';
import { InteractiveComponent } from './interactive/interactive.component';

import { McqComponent } from './activities/mcq/mcq.component';

import { PageService } from '../services/page.service';
import { BookmarkService } from '../components/bookmarks/service/bookmark.service';
//import { TagsService } from '../components/tags/service/tags-add-dialog.service';
import { MessageService } from '../services/message.service';
import { QuestionBankDBService } from '../services/questionbank.dbservice.service';

import { MatDialog } from '@angular/material';
import { EndComponentDialog } from './dialogs/end/end.component';
import { ActivityEndComponent } from './dialogs/activity-end/activity-end.component';

import { AdaptiveLearningService } from '../services/adaptive-learning.service';
import { UserdbService } from '../services/userdb.service';
import { DragAndDropComponent } from './activities/drag-and-drop/drag-and-drop.component';
import { YesNoComponent } from './activities/yes-no/yes-no.component';
import { ShortAnswerComponent } from './activities/short-answer/short-answer.component';
import { OverlayNotpadService } from '../services/overlay-notpad.service';
import { LearningPointsService } from '../services/learning-points.service';

import { ChapterListService } from '../services/coursedb.service';
import { List } from 'immutable';
import { Chapter } from '../models/chapter.model';
import { Unit } from '../models/unit.model';
import { Lesson } from '../models/lesson.model';

import { environment } from '../../environments/environment';
import { Common } from '../services/common';
import { AlertService } from '../services/alert/alert.service';
import { StudenttextbookComponent } from '../notebook/studenttextbook/studenttextbook.component';
import { AppDefaultsService } from '../services/app-defaults.service';

@Component({
  selector: 'app-view',
  styleUrls: ['./view.component.scss'],
  templateUrl: './view.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class ViewComponent implements AfterViewInit {
  loaded = false;
  currentModule;

  private currentComponent: any;
  private componentRef: any;

  canGoPrevious = false;
  canGoNext = false;

  currentSlide = 0;
  path = '';
  slide: any = false;
  tmpUrl: string;

  chapters: List<Chapter>;
  c_chapter: number;
  chapter: Chapter;
  c_unit: number;
  unit: Unit;
  c_lesson: number;
  lesson: any;

  adaptive = false;
  inAdaptiveSession = false;

  isFullscreen = false;
  fsIcon = 'zoom_out_map';

  subscriptions = [];
  type; // = 'lesson';
  activityCount = 0;
  activityFound = false;

  activiti_image = 'assets/images/activity_si.jpg';

  fsToggle = -1;
  finalslideadaptive = false;

  //private web_xpath:string = '';

  @ViewChild(ContentDirective, {static: false}) ContetnHost: ContentDirective;

  constructor(private http: HttpClient,
    private questionBankService: QuestionBankDBService,
    private _componentFactoryResolver: ComponentFactoryResolver,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService,
    private bookmarkService: BookmarkService,
    //private tagsService: TagsService,
    private location: Location,
    private dialog: MatDialog,
    private adaptiveService: AdaptiveLearningService,
    private overlayNotpadService: OverlayNotpadService,
    private userdbService: UserdbService,
    public messageService: MessageService,
    private changeRef: ChangeDetectorRef,
    private chapterListService: ChapterListService,
    private learningPointsService: LearningPointsService,
    private common: Common
  ) {
    this.subscriptions.push (
      this.pageService.route.subscribe(xpage => {
        this.type = this.pageService.getCurrentPage();
        //const pageData = this.pageService.getCurrentPageData();
        /* const value = {chapter: pageData[1], unit: pageData[2], lesson: pageData[3], page: null};
        if (pageData[4] != undefined && Number(pageData[4]) < 1000) { value.page = Number(pageData[4]) - 1; } */
      })
    );

    this.activiti_image = 'assets/images/activity_' + environment.envName + '.jpg';

    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
        this.isFullscreen = val;
        this.fsIcon = this.isFullscreen ? 'fullscreen_exit' : 'zoom_out_map';
        this.changeRef.markForCheck();
    }));
  }

  ngOnInit() {
    this.subscriptions.push (this.route.params.subscribe((value: Params) => {
      //const value = {chapter: pageData[1], unit: pageData[2], lesson: pageData[3], page: null};
      //if (pageData[4] != undefined && Number(pageData[4]) < 1000) { value.page = Number(pageData[4]) - 1; }

      this.currentSlide = 0;
      this.c_chapter = Number(value.chapter);
      this.c_unit = Number(value.unit);

      this.chapterListService.loadChapterData().then(_=>{
        ChapterListService.AllChapters().then((chaps: List<Chapter>) => {
          this.chapters = chaps;
        });
        ChapterListService.getChapterById(this.c_chapter).then(c => {
          this.chapter = c;
        });
        ChapterListService.getUnitById(this.c_chapter, this.c_unit).then(u => {
          this.unit = u;
        });

        let les_id = value.id;
        if (this.type == 'lesson' && (les_id == undefined || les_id == 0)) {
          les_id = 1;
        }

        if (les_id !== undefined) {
          this.c_lesson = Number(les_id);
          if (value.slide !== undefined && Number(value.slide) < 1000) {
            this.currentSlide = Number(value.slide) - 1;
          }

            ChapterListService.getLessonById(value.chapter, value.unit, les_id).then(l => {
            this.lesson = l;
            for (let i = 0; i < l.content.length; i++) {
              const e = l.content[i];
              if (this.type == 'activities' && (e.type == 'activity' || (e.activity === true && e.activity !== undefined) || e.type == 'interactive')) {
                this.activityFound = true;
                break;
              }
            };

            this.startSlides();
            if (!this.activityFound && this.type == 'activities') { this.loaded = true; }
            if (this.type !== 'activities') { this.activityFound = true; }

            this.startSlides();
          });
        } else {
          this.lesson = [];
          // let chap = ChapterListService.getChapterById(this.c_chapter);
          ChapterListService.getUnitById(this.c_chapter, this.c_unit).then(unit => {
            let lesson = new Lesson();
            lesson = lesson.setName(this.messageService.get('activities'));

            const allContent: Array<any> = [];
            // for(let u=1; u < chap.units.length; u++){
              // let unit = chap.units[u];
              for (let l = 0; l < unit.lessons.size; l++) {
                const _les = unit.lessons.get(l);
                for (let c = 0; c < _les.content.length; c++) {
                  const content = _les.content[c];
                  content.chapter = this.c_chapter;
                  content.unit   = unit.id;
                  content.lesson = _les.id;
                  content.currentSlide = c;
                  if (this.type == 'activities' &&
                      content.activity !== undefined &&
                      content.activity === true) {
                    allContent.push(content);
                    this.activityFound = true;
                  }
                };
              }
            lesson = lesson.setContent(allContent);
            this.lesson = lesson;
            this.startSlides();
          });
          if (!this.activityFound && this.type == 'activities') { this.loaded = true; }
          if (this.type !== 'activities') { this.activityFound = true; }

          // }
        }

        this.tmpUrl = `${Common.variables.path}/${value.chapter}/${value.unit}/${les_id}/`;
        this.path = `assets/data/${this.tmpUrl}`;
      });

    }));
  }

  ngOnChanges() {
  }

  ngAfterViewInit() {
    // this.adaptiveService.test();
    //  this.fsToggle = setTimeout(()=>this.toggleFullscreen(), 3000);
    /* if(this.activityCount == 0 && this.type == 'activities'){
      this.activityFound = false;
      this.loaded = true;
    } else this.activityFound = true; */
  }

  ngOnDestroy() {
    clearInterval(this.fsToggle);
    this.pageService.setFullscreen(false);
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  createBreadCrumb() {
    const bc = [];
    ChapterListService.getChapterById(this.c_chapter).then(c => {
      //bc.push ( {name: c.name, url: `/chapter/${c.id}`} );
      ChapterListService.getUnitById(this.c_chapter, this.c_unit).then(u => {
        //bc.push ({name: u.name, url: `/unit/${c.id}/${u.id}`});
        bc.push ({name: u.name, url: `${c.id}/${u.id}`});
        /*
        if (this.c_lesson) {
          ChapterListService.getLessonById(this.c_chapter, this.c_unit, this.c_lesson).then(l => {

            bc.push ({name: l.name, url: `${c.id}/${u.id}/${l.id}`});

            if (this.c_lesson !== undefined) {
              const slide = this.lesson.content[this.currentSlide];
              bc.push ({name: slide.name, url: `${c.id}/${u.id}/${l.id}/${slide.id}`});
            }
          });
        } else {
          this.pageService.updatePageBreadCrumb(bc);
          this.changeRef.markForCheck();
        }
        */
        //this.changeRef.markForCheck();
        this.pageService.updatePageBreadCrumb(bc);
      });
    });

  }

  startSlides() {
    let background = document.querySelector('.mat-sidenav-content .background');
    if (background) background.scrollTo({top:0, behavior: 'smooth'})

    if (this.currentSlide < 0 || this.currentSlide >= this.lesson.content.length) { return; }
    if (this.currentSlide > 0) { this.canGoPrevious = true; }
    if (this.currentSlide < this.lesson.content.length) { this.canGoNext = true; }

    this.slide = this.lesson.content[this.currentSlide];
    const slide = this.slide;

    if (this.type == 'lesson') {
      this.createBreadCrumb();
      this.adaptive = slide.adaptive || false;
    } else {
      this.pageService.updatePageTitle(this.messageService.get('activities'));
      this.adaptive = false;
    }

    this.inAdaptiveSession = false;

    this.bookmarkService.setData({
      type: 'lesson',
      url: `lesson/${this.tmpUrl}`,
      slide: this.currentSlide + 1,
      chapter: this.c_chapter,
    }, slide.name);

    /* this.tagsService.setData({
      type: 'lesson',
      url: `lesson/${this.tmpUrl}${this.currentSlide + 1}`,
    }, slide.name, this.c_chapter); */

    this.canGoNext = this.currentSlide < this.lesson.content.length - 1;
    this.canGoPrevious = this.currentSlide > 0;
    switch (slide.type) {
      case 'image':
        if (this.type == 'activities') {this.nextSlide(); return; }
        this.currentModule = this.loadComponent(new ContentItem(ImageComponent, {url: this.path + slide.data.url}));
        break;
      case 'video':
        if (this.type == 'activities') {this.nextSlide(); return; }
        const sources = [];
        slide.data.url.forEach(element => {
          const elem = Object.assign({}, element);
          if (Common.variables.data_root !== undefined){
            elem.src = Common.variables.data_root + this.tmpUrl + elem.src;
          } else {
            elem.src = this.path + elem.src;
          }
          sources.push(elem);
        });
        this.currentModule = this.loadComponent(new ContentItem(VideoComponent, {sources: sources, poster: this.common.getThumbnail(this.c_chapter,this.c_unit,this.c_lesson, this.slide)}));
        break;
      case 'activity':
        console.log(slide);
        if (Common.variables.data_root !== undefined){
          this.path = `${Common.variables.data_root}${this.tmpUrl}`;
        } else {
          this.path = `assets/data/${Common.variables.path}/${this.tmpUrl}`;
        }
        if (this.type == 'activities') {
          this.activityCount++;
          this.tmpUrl = `${this.c_chapter}/${this.c_unit}/${slide.lesson ? slide.lesson : this.c_lesson}/`;
          this.path = `${Common.variables.data_root}${Common.variables.path}/${this.tmpUrl}`;
        }
        this.currentModule = this.loadComponent(new ContentItem(html5Component, {path: this.path, url: this.path + slide.data.url, id: slide.data.id, call: slide.data.call}));
        let s = 0;
        const ss = setInterval(() => {
          if  (s == 15) {
            this.changeRef.markForCheck();
            clearInterval(ss);
          }
          s++;
        }, 300);
        break;
      case 'interactive':
        if (this.type == 'activities') {
          this.activityCount++;
          this.tmpUrl = `${this.c_chapter}/${this.c_unit}/${slide.lesson ? slide.lesson : this.c_lesson}/`;
          this.tmpUrl = `${this.c_chapter}/${this.c_unit}/${slide.lesson ? slide.lesson : this.c_lesson}/`;
          if (Common.variables.data_root !== undefined){
            this.path = Common.variables.data_root + this.tmpUrl;
          } else {
            this.path = `assets/data/${Common.variables.path}/${this.tmpUrl}`;
          }
        }
        this.currentModule = this.loadComponent(new ContentItem(InteractiveComponent,
          { data: slide.data,
            c_chapter: this.c_chapter, c_unit: this.c_unit,
            c_lesson: slide.lesson ? slide.lesson : this.c_lesson,
            currentSlide: (slide.currentSlide !== undefined ? slide.currentSlide : this.currentSlide) + 1 }));
        break;
    }

    this.changeRef.markForCheck();
  }

  testAdaptive() {
    // return new Promise((resolve, reject) => {
      if (this.inAdaptiveSession) {
        // reject(false);
        if (this.finalslideadaptive == true) {
            this.finalslideadaptive = false;
                this.inAdaptiveSession = true;
                this.viewCallBack('end');
          } else {
              this._startNextSlide();
          }
        return;
      }
      this.questionBankService.find(this.c_chapter, this.c_unit, this.c_lesson, this.currentSlide + 1)
      .then((res: any) => {
        console.log(res);
        const quizes = res.docs;
        if (quizes.length > 0) {

          // pick a random one
          const quiz: any = quizes[ Math.floor(quizes.length * Math.random()) ];

          if (quiz.qtype == 'mcq') {
            this.currentModule = this.loadComponent(new ContentItem(McqComponent, quiz.data));
          } else if (quiz.qtype == 'dnd') {
            this.currentModule = this.loadComponent(new ContentItem(DragAndDropComponent, quiz.data));
          } else if (quiz.qtype == 'yesno') {
            this.currentModule = this.loadComponent(new ContentItem(YesNoComponent, quiz.data));
          } else if (quiz.qtype == 'shortanswer') {
              this.currentModule = this.loadComponent(new ContentItem(ShortAnswerComponent, quiz.data));
          }

          this.inAdaptiveSession = true;
          // resolve(true);
        } else {
          // this.inAdaptiveSession = false;
          // reject(false);
          // this.nextSlide();
          if (this.finalslideadaptive == true) {
            this.finalslideadaptive = false;
                this.inAdaptiveSession = true;
               this.viewCallBack('end');
          } else {
              this._startNextSlide();
          }

        }
      // }).catch(()=>{
        // this.inAdaptiveSession = false;
        // reject(false);
        // this.nextSlide();
      });
    // });
  }

  nextSlide() {
    if (this.type == 'lesson') {
      if (!this.inAdaptiveSession) {
        this.testAdaptive();
      } else if (this.finalslideadaptive == true) {
           this.viewCallBack('end');
      } else {
        this._startNextSlide();
      }
    } else {
      this._startNextSlide();
    }
    this.changeRef.markForCheck();
  }

  _startNextSlide() {
    this.inAdaptiveSession = false;
    if (this.currentSlide + 1 >= this.lesson.content.length) { return; }
    this.canGoNext = true;
    this.currentSlide++;
    this.startSlides();
  }

  PreviousSlide() {
    if (this.currentSlide <= 0) { return; }
    this.canGoPrevious = true;
    this.currentSlide--;
    this.startSlides();
  }

  gotoSlide(id) {
    if (id < 0 || id > this.lesson.content.length) { return; }
    if (this.currentSlide > 0) { this.canGoPrevious = true; }
    if (this.currentSlide < this.lesson.content.length) { this.canGoNext = true; }
    this.currentSlide = id;
    this.startSlides();
  }

  loadComponent(item: ContentItem) {
    const componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    const viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    const componentRef = viewContainerRef.createComponent(componentFactory);
    const ref: any = (<ContentComponentInterface>componentRef.instance);
    this.currentComponent = ref;
    ref.data = item.data;
    this.loaded = false;
    this.subscriptions.push (ref.callBack.subscribe((_data) => { this.viewCallBack(_data); }));
    this.changeRef.markForCheck();
  }

  viewCallBack(_data) {
    console.log(_data);
    if (_data == 'next') {
      this.nextSlide();
    } else if (_data == 'end') {
      if (this.slide.type === 'video') {
        const docid = this.c_chapter + '_' + this.c_unit + '_' + this.c_lesson + '_' + this.currentSlide;
        this.userdbService.put(docid, {
          type : 'completion',
          completed_on: new Date().getTime(),
        }, 'COMPLETION');
        /* this.userdbService.put(docid, function(doc) {
          if (doc.type === undefined) {
            doc.type = 'completion';
          }
          doc.completed_on = new Date().getTime();
          return doc;
        }); */
      }

      if (this.currentSlide == this.lesson.content.length - 1) {
        /* if (this.type == 'lesson' && !this.inAdaptiveSession) {
          this.finalslideadaptive = true;
          this.testAdaptive();
          return;
        }
        const dialogRef = this.dialog.open(EndComponentDialog, {
          // height: '60%',
          width: '60%'
        });
        dialogRef.componentInstance.chapter = this.c_chapter;
        dialogRef.componentInstance.unit = this.c_unit;
        dialogRef.componentInstance.lesson = this.c_lesson;

        const nextLessonData: any = this.getNextLessonData();

        dialogRef.componentInstance.subheading = nextLessonData[0];
        dialogRef.componentInstance.lessonLink = nextLessonData[1];
        dialogRef.componentInstance.endOfBook = nextLessonData[2];
        this.learningPointsService.getBestEvent().then(r => {
          let bigButton = 'lesson';
          switch (r) {
            case LearningPointsService.EVENT_ACTIVITY_VIEW: bigButton = 'activity'; break;
            case LearningPointsService.EVENT_LESSON_VIEW: bigButton = 'lesson'; break;
            case LearningPointsService.EVENT_EXAM_VIEW: bigButton = 'exam'; break;
            case LearningPointsService.EVENT_SHORTNOTE_VIEW: bigButton = 'shortnote'; break;
            case LearningPointsService.EVENT_TEXTBOOK_VIEW: bigButton = 'textbook'; break;
          }
          dialogRef.componentInstance.updateButtons(bigButton);
        })
        this.subscriptions.push (dialogRef.afterClosed().subscribe(val => {
          if (val == 'endOfBook') {

            this.alertService.alert(
              this.messageService.get('all_lessons_view_end'),
              this.messageService.get('all_lessons_view_end_message'),
              [this.alertService.BTN_YES, this.alertService.BTN_NO]
            ).then(ret => {
              if (ret == this.alertService.BTN_YES) {
                this.router.navigate([`lesson/1/1/1`]);
              };
            });

            return;
          }
          if (val) {
            this.router.navigate([val]);
          }
        })); */
      } else {
        this.nextSlide();
      }
    } else if (_data.adaptive && _data.result == true) {
      // this.inAdaptiveSession = false;
     // this.nextSlide();

      const dialogRef = this.dialog.open(ActivityEndComponent);
      dialogRef.componentInstance.text = this.messageService.get('you_are_correct');
      this.subscriptions.push (dialogRef.afterClosed().subscribe(val => {
            if (val) {
                this.nextSlide();
            } else {
                this.gotoSlide(this.currentSlide);
            }
        }));
    } else if (_data.adaptive && _data.result == false) {
      // this.inAdaptiveSession = false;
      const dialogRef = this.dialog.open(ActivityEndComponent);
      dialogRef.componentInstance.text = this.messageService.get('you_are_wrong');
      // this.gotoSlide(this.currentSlide);
      this.subscriptions.push (dialogRef.afterClosed().subscribe(val => {
        if (val) {
            this.nextSlide();
        } else {
            this.gotoSlide(this.currentSlide);
        }
      }));




    } else {
      this.loaded = (_data && _data.loaded);
    }
    this.changeRef.markForCheck();
  }

  getNextLessonData() {
    let heading_msg_row = '';
    let lessonName = '';
    let lessonLink;
    let endOfBook = false;

    let c_index = this.chapters.findIndex((c: Chapter) => { return (Number(c.id) === Number(this.c_chapter)) });
    let u_index = this.chapter.units.findIndex((u: Unit) => { return (Number(u.id) === Number(this.c_unit)) });
    let l_index = this.unit.lessons.findIndex((l: Lesson) => { return (Number(l.id) === Number(this.c_lesson)) });

    // If next lesson section available
    const lessonSize = this.unit.lessons.filter((l: Lesson) => (l.hide === undefined || l.hide === false)).size;
    const hiddenLessons = this.unit.lessons.size - lessonSize;
    if (l_index < lessonSize - 1) {
      l_index++;
      const item = this.unit.lessons.get(l_index);
      lessonName = item.name;
      lessonLink = `lesson/${this.c_chapter}/${this.c_unit}/${item.id}`;
      heading_msg_row = MessageService.get('next_section');
      heading_msg_row = heading_msg_row.replace('[[lesson]]', lessonName);
    } else if (l_index == lessonSize - 1
    && u_index < this.chapter.units.size - 1 ) {
      u_index++;
      const item_unit = this.chapter.units.get(u_index);
      const item = item_unit.lessons.get(0);
      lessonName = item.name;
      lessonLink = `lesson/${this.c_chapter}/${item_unit.id}/${item.id}`;

      heading_msg_row = MessageService.get('next_section_unit');
      heading_msg_row = heading_msg_row.replace('[[unit]]', item_unit.name);
      heading_msg_row = heading_msg_row.replace('[[lesson]]', item.name);
    } else if (u_index == this.chapter.units.size - 1
    && c_index < this.chapters.size - 1) {
      c_index++;
      const item_chap = this.chapters.get(c_index);
      const item_unit = item_chap.units.get(0);
      const item = item_unit.lessons.get(0);
      lessonName = item.name;
      lessonLink = `lesson/${item_chap.id}/${item_unit.id}/${item.id}`;

      heading_msg_row = MessageService.get('next_section_chapter');
      heading_msg_row = heading_msg_row.replace('[[chapter]]', item_chap.name);
      heading_msg_row = heading_msg_row.replace('[[unit]]', item_unit.name);
      heading_msg_row = heading_msg_row.replace('[[lesson]]', item.name);
    } else {
      heading_msg_row = MessageService.get('all_lessons_view_end');
      endOfBook = true;
    }

    lessonName = heading_msg_row;
    this.changeRef.markForCheck();

    return [lessonName, lessonLink, endOfBook];
  }

  toggleFullscreen() {
    this.pageService.setFullscreen(!this.isFullscreen);
    /* this.isFullscreen = !this.isFullscreen;
    this.fsIcon = this.isFullscreen ? 'fullscreen_exit' : 'zoom_out_map';
    this.changeRef.markForCheck(); */
  }

  getOverlayNotpad() {
    // let pdata = this.pageService.getCurrentPageData();
  }

  gotoExam() {
    const pdata = this.pageService.getCurrentPageData();
    this.router.navigate(['quiz', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.c_chapter, this.c_unit, this.c_lesson]);
  }

  gotoLesson() {
    const navData = ['lesson', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.c_chapter, this.c_unit];
    if (this.c_lesson !== undefined) {
      navData.push(this.c_lesson);
    }
    this.router.navigate(navData);
  }

  gotoShortnotes() {
    const navData = ['shortnote', this.c_chapter, this.c_unit];
    if (this.c_lesson !== undefined) {
      navData.push(this.c_lesson);
    }
    this.router.navigate(navData);
  }

  gotoTextBook() {
    const navData = ['textbook', this.c_chapter, this.c_unit];
    if (this.c_lesson !== undefined) {
      navData.push(this.c_lesson);
    }
    this.router.navigate(navData);
  }

  gotoActivitiy() {
    const navData = ['activities', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.c_chapter, this.c_unit];
    if (this.c_lesson !== undefined) {
      navData.push(this.c_lesson);
    }
    this.router.navigate(navData);
  }

  tags() {
    const name = '';
    Common.events.emit('VIDEO_PAUSE');
    /* this.tagsService.add(()=>{
      Common.events.emit('VIDEO_PLAY');
    }); */
  }

  bookmark() {
    const name = '';
    Common.events.emit('VIDEO_PAUSE');
    this.bookmarkService.add(()=>{
      Common.events.emit('VIDEO_PLAY');
    });
  }

  textbook() {
    const pdata = this.pageService.getCurrentPageData();
    const dialogRef = this.dialog.open(StudenttextbookComponent, {width: '80%', height: '80%'});
    dialogRef.componentInstance.chapter = this.c_chapter;
    dialogRef.componentInstance.units = this.c_unit;
    dialogRef.componentInstance.lesson = this.c_lesson;
  }
}

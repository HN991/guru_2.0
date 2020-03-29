import { Component, OnInit, Input, Output, EventEmitter,
  ViewContainerRef, ElementRef, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { ChapterListService, mainDBService} from '../../services/coursedb.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { Common } from '../../services/common';

import { LearningPointsService } from '../../services/learning-points.service';
import { Unit } from '../../models/unit.model';
import { Lesson } from '../../models/lesson.model';
import { MessageService } from '../../services/message.service';
import { LessonItemComponent } from './item/item.component';
import { List } from 'immutable';
import { MatDialog } from '@angular/material';
import { ActivateService } from '../activate/activate.service';

import { trigger, state, style, animate, transition } from '@angular/animations';
import { Chapter } from '../../services/structure.service';
import { AlertService } from '../../services/alert/alert.service';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

// import bodymovin from 'bodymovin';

@Component({
  selector: 'app-unit',
  templateUrl: './unit.component.html',
  styleUrls: ['./unit.component.scss'],
  //changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('openClose', [
      state('open', style({
        opacity: 1,
      })),
      state('closed', style({
        opacity: 0,
      })),
      transition('*=>closed',animate(1)),
      transition('*=>open',animate(300)),
    ]),
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0
      })),
      transition('void <=> *', animate(200)),
    ]),
  ],
})
export class LessoninfoComponent implements OnInit {
  data: Unit;
  @Input() selectedLessonId: any;
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  index: Number = 0;
  chapter_id: any;
  unit_id: any;
  lessons: any;
  activity_disabled = true;
  @ViewChild('lessonitem', {static: false}) lessonitem: LessonItemComponent;

  isActivated = true;
  isChapterFree = true;
  isUnitFree = true;
  isLessonFree = true;

  chapter: any;
  
  selected_lesson: any;
  pageLodingProgress: any;

  subscriptions = [];

  isOpen = false;
  isOpenUnit = false;
  noDataFound = false;

  settings:any = {};
  
  //price:String;
  product: number;


  grade:any;
  subject:any;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private elementRef: ElementRef,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private pageService: PageService,
    private alertService: AlertService,
    private userDB: UserdbService,
    public ads: AppDefaultsService,
    private changeRef: ChangeDetectorRef,
    private learningPointsService: LearningPointsService,
    private chapterListService: ChapterListService,
    public messageService: MessageService,
    private _mainDBService: mainDBService,
    public dialog: MatDialog,
    public activateService: ActivateService,
  ) {
    console.log('constructor');
    this.subscriptions.push(
      ChapterListService.events.subscribe(r => {
        if (r === ChapterListService.EVENT_KNOWLEDGE_UPDATED) {
          this.changeRef.markForCheck();
        }
      })
    )

    /* this._mainDBService.getInstance().then((inst:any)=>{
      this.product = Number(inst.product);
    }); */

    this.product = Number(Common.variables.product);
    
    this.subscriptions.push(Common.activationEvent.subscribe(data => {
      if (data.action == 'ACTIVE') this.isActivated = data.value;
      //if (data.action == 'SHOW_ACTIVATION') this.activate();
    }));


    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;

    this.changeRef.markForCheck();
  }

  ngOnInit() {
    console.log('ngOnInit');
  }

  openActivator(){
    return new Promise<any>((resolve, reject) => {
      this.activateService.isActivated(this.product)
      .then((r: boolean) => {
        this.isActivated = r;
        resolve(true);
      }).catch(e => {
        this.isActivated = false;
        resolve(false);
      });
    });
  }

  initView(data) {
    this.activity_disabled = true;
    let tmp = List<Lesson>();
    let hasActivity: boolean;

    //this.selectedLessonId = false;
    //if (this.settings[`selectedLesson_${this.chapter_id}_${this.unit_id}`] !== undefined){
    this.selectedLessonId = localStorage.getItem('sel_lesson');
    /* if (this.selectedLessonId){
      this.selectedLessonId = this.settings[`selectedLesson_${this.chapter_id}_${this.unit_id}`];
    } */
    //localStorage.setItem('sel_lesson', `${this.selectedLessonId}`);

    data.lessons.forEach((elem: Lesson) => {
      hasActivity = false;
      elem.content.forEach((cont: any) => {
        if (cont.type == 'activity' || cont.type == 'interactive') {
          this.activity_disabled = false;
        }
        if (!hasActivity && (cont.type == 'activity' || cont.type == 'interactive') ) {
          hasActivity = true;
        }
      });

      elem = elem.setDisabled( !hasActivity );
      if (!this.selectedLessonId) {
        this.selected_lesson = elem;
        this.selectedLessonId = this.selected_lesson.id;
        this.lessonitem.selectLesson(this.selected_lesson);
      } else if (this.selectedLessonId == elem.id) {
        this.selected_lesson = elem;
        this.selectedLessonId = this.selected_lesson.id;
        this.lessonitem.selectLesson(this.selected_lesson); 
      }
      tmp = tmp.push(elem);
    });
    this.lessons = tmp;
    this.changeRef.markForCheck();

    this.userDB.get('', 'COMPLETION').then((ret:Array<any>)=>{

      this.lessons.forEach((lesson: Lesson) => {
        lesson.content.forEach(slide => {
          const docid = this.chapter_id + '_' + this.unit_id + '_' + lesson.id + '_' + slide.id;
          if (ret.findIndex(x=> x.name == docid) > -1){
            lesson.setCompletione(100);
          }
        });
        tmp = tmp.push(lesson);
      });
    })

    /* this.selectedLessonId = 0;
    if (this.settings[`selectedLesson_${this.chapter_id}_${this.unit_id}`] != undefined) {
      this.selectedLessonId = this.settings[`selectedLesson_${this.chapter_id}_${this.unit_id}`];
      this.changeRef.markForCheck();
    }*/

    /* if (this.settings[`selectedLesson_${this.chapter_id}_${this.unit_id}`] !== undefined){
      this.selectedLessonId = this.settings[`selectedLesson_${this.chapter_id}_${this.unit_id}`];
      ChapterListService.getLessonById(this.chapter_id, this.unit_id, this.selectedLessonId).then((lesson:any)=>{
        this.selected_lesson = lesson;
        this.changeRef.markForCheck();
      });
    } else {
      this.selected_lesson = this.lessons.get(0);
      this.selectedLessonId = this.selected_lesson.id;
      this.lessonitem.selectLesson(this.selected_lesson);
      this.changeRef.markForCheck();
    }; */


    /* this.userDB.get(`settings`).then((r: any) => {
      if (r[`selectedLesson_${this.chapter_id}_${this.unit_id}`] != undefined) {
        this.selectedLessonId = r[`selectedLesson_${this.chapter_id}_${this.unit_id}`];
        this.changeRef.markForCheck();
      }
    }); */

    //const backgroundHTML: any = document.getElementsByClassName('background')[0];


    /* if (this.lessonitem) {
      this.lessonitem.lessons = this.lessons;
      this.lessonitem.selected = this.selectedLessonId;
      if (this.selected_lesson) this.lessonitem.selectLesson(this.selected_lesson);
      this.lessonitem.changeRef.markForCheck();
    } */

  }

  ngOnDestroy() {

    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });

    this.settings[`updated`] = (new Date()).getTime();
    this.userDB.put(`units`, this.settings);

    /* localStorage.removeItem('sel_chapter');
    localStorage.removeItem('sel_unit');
    localStorage.removeItem('sel_lesson'); */

    /* if (this.chapter_id == undefined || this.data == undefined || this.data.id == undefined || this.selectedLessonId == undefined ) {
      return true;
    } */

    /* let backgroundHTML:any = document.getElementsByClassName('background')[0];
    backgroundHTML.style.backgroundImage = 'none'; */
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit');
    
    this.pageLodingProgress = this.alertService.showProgress("loading...");
    
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.chapter_id = value.chapter;
      this.unit_id = value.unit;

      //localStorage.getItem('sel_chapter');
      if (!this.unit_id) this.unit_id = localStorage.getItem('sel_unit');

      localStorage.setItem('sel_chapter', `${this.chapter_id}`);
      localStorage.setItem('sel_unit', `${this.unit_id}`);
      
      this.chapterListService.loadChapterData().then(_=>{
        ChapterListService.getChapterById(this.chapter_id).then((c:any) => 
        {
          this.chapter = c;

          if (c.units == undefined) this.noDataFound = true;

          this.isChapterFree = c.free;

          //this.isActivated = c.free === true;
          this.activateService.isActivated(this.product)
          .then((r: boolean) => {
            this.isActivated = r;
          }).catch(e => {
            this.isActivated = false;
          });
          this.createBreadCrumb();

          if (this.unit_id == undefined) this.unit_id = 1;
          //if (this.selectedLessonId == undefined) this.selectedLessonId = 1;

          this.unitSelect(this.unit_id);

          this.pageLodingProgress.close();
        
          this.changeRef.markForCheck();

        }).catch((e)=>{
          console.log(e);
          this.pageLodingProgress.close();
        }).finally(()=>{
          this.pageLodingProgress.close();
        });
      }).catch(()=>{
        this.alertService.alert('Error', 'Error loading data.');
        this.pageLodingProgress.close();
      }).finally(()=>{
        this.pageLodingProgress.close();
      });

      this.changeRef.markForCheck();
    }));

  }

  ngOnChanges() {
    console.log('ngOnChanges');
  }

  ngAfterContentInit() {
    console.log('ngAfterContentInit');
    this.changeRef.markForCheck();
  }

  addAnimation(container, path) {
    const info: any = document.getElementsByClassName('home-lessoninfo')[0];
    const items: any = Array.from(<HTMLCollection>info.getElementsByClassName(container));
    items.forEach(element => {
      /* bodymovin.loadAnimation({
        container: element, // the dom element that will contain the animation
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: path // the path to the animation json
      }); */
    });

  }

  createBreadCrumb() {
    const bc = [];
    //ChapterListService.getChapterById(this.chapter_id).then(c => {
      bc.push ( {name: this.chapter.name, url: `${this.chapter.id}`} );
      //bc.push ({name: this.data.name, url: `/unit/${c.id}/${this.data.id}`});
      this.pageService.updatePageBreadCrumb(bc);
    //f});
    this.changeRef.markForCheck();
  }

  unitSelect(_unit, ev = false){
    this.isOpen = false;
    this.isOpenUnit = false;
    this.unit_id = _unit;
    localStorage.setItem('sel_unit', `${this.unit_id}`);

    if (ev) localStorage.removeItem('sel_lesson');

    let unit_pageLodingProgress = this.alertService.showProgress();

    ChapterListService.getUnitById(this.chapter_id, _unit).then(data => {
      if (!data) {
        this.noDataFound = true;
        unit_pageLodingProgress.close();
        this.changeRef.markForCheck();
        return;
      }

      if (this.isActivated == false && this.isChapterFree != true && data.free != true) {
        this.activate();
      }
      this.data = data;
      this.lessons = data.lessons;

      setTimeout(() => {
        this.isOpenUnit = true;
        this.isOpen = true;
        unit_pageLodingProgress.close();
      }, 350); 

      this.initView(data); 

      this.changeRef.markForCheck();


    }).catch(()=>{
      unit_pageLodingProgress.close();
    })
    this.changeRef.markForCheck();
  }

  LessonItemClicked(ev) {
    switch (ev[0]) {
      case 'lesson':
        this.isOpen = false;
        this.selected_lesson = ev[1];
        this.selectedLessonId = this.selected_lesson.id;
        localStorage.setItem('sel_lesson', `${this.selectedLessonId}`);

        this.settings[`selectedLesson_${this.chapter_id}_${this.unit_id}`] = this.selectedLessonId;
        /* this.userDB.get(`settings`)
        .then((r: any) => {
          r[`selectedLesson_${this.chapter_id}_${this.unit_id}`] = this.selectedLessonId;
          this.userDB.safePut(`settings`, r)
        }); */
        
        setTimeout(() => {
          this.isOpen = true;
        }, 350); 
        break;
      case 'activation':
        this.activate();
        break;
    }
  }
  
  startLesson() {
    /* if (!this.isActivated) {
      this.activate();
      return;
    } */

    if (this.isActivated == false && this.isChapterFree != true && this.data.free != true && this.selected_lesson != true) {
      this.activate();
      return;
    }

    this.learningPointsService.addEvent(LearningPointsService.EVENT_LESSON_VIEW);

    this.router.navigate(['lesson', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.chapter_id, this.data.id, this.selected_lesson.id ]);
    // this.callBack.emit(["lesson",this.chapter_id, this.data.id, id]);
  }

  startActivities(sendlesson = true) {
    
    if (this.isActivated == false && this.isChapterFree != true && this.data.free != true && this.selected_lesson != true) {
      this.activate();
      return;
    }

    //if (this.selected_lesson && this.selected_lesson.disabled) return;

    this.learningPointsService.addEvent(LearningPointsService.EVENT_ACTIVITY_VIEW);
    const a = ['activities', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.chapter_id, this.data.id ];
    if (this.selected_lesson.id !== undefined && sendlesson == true) { a.push(this.selected_lesson.id); }
    this.router.navigate(a);
    // this.callBack.emit(["lesson",this.chapter_id, this.data.id, id]);
  }

  startExam() {

    if (this.isActivated == false && this.isChapterFree != true && this.data.free != true && this.selected_lesson != true) {
      this.activate();
      return;
    }

    this.learningPointsService.addEvent(LearningPointsService.EVENT_EXAM_VIEW);
    // this.callBack.emit(["exam",this.chapter_id, this.data.id, id]);
    this.router.navigate(['quiz', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.chapter_id, this.data.id, this.selected_lesson.id ]);
  }

  startTextBook() {

    if (this.isActivated == false && this.isChapterFree != true && this.data.free != true && this.selected_lesson != true) {
      this.activate();
      return;
    }
    
    // this.callBack.emit(["textbook",this.chapter_id, this.data.id, id]);
    this.learningPointsService.addEvent(LearningPointsService.EVENT_TEXTBOOK_VIEW);
    this.router.navigate(['textbook', this.chapter_id, this.data.id, this.selected_lesson.id ]);
  }

  expandedEvent(e) {
    console.log(e);
    this.selectedLessonId = e;
    localStorage.setItem('sel_lesson', `${this.selectedLessonId}`);
  }

  startShortNote() {
    
    if (this.isActivated == false && this.isChapterFree != true && this.data.free != true) {
      this.activate();
      return;
    }
    
    this.learningPointsService.addEvent(LearningPointsService.EVENT_SHORTNOTE_VIEW);
    this.router.navigate(['shortnote', this.chapter_id, this.data.id]);
  }

  dummy() {}

  lessonExam() {

    if (this.isActivated == false && this.isChapterFree != true) {
      this.activate();
      return;
    }

    this.router.navigate(['quiz', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.chapter_id ]);
  }

  activate(){
    Common.activationEvent.emit({'action' : 'SHOW_ACTIVATION'});
  }

}

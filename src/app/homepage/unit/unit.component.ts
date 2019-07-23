import { Component, OnInit, Input, Output, EventEmitter,
  ViewContainerRef, ElementRef, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { ChapterListService, mainDB} from '../../services/coursedb.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { Common } from '../../services/common';

import { LearningPointsService } from '../../services/learning-points.service';
import { Unit } from '../../models/unit.model';
import { Lesson } from '../../models/lesson.model';
import { MessageService} from '../../services/message.service';
import { LessonItemComponent } from './item/item.component';
import { List } from 'immutable';
import { MatDialog } from '@angular/material';
import { ActivateComponent } from '../activate/activate.component';
import { ActivateService } from '../activate/activate.service';

// import bodymovin    from 'bodymovin';

@Component({
  selector: 'app-unit',
  templateUrl: './unit.component.html',
  styleUrls: ['./unit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LessoninfoComponent implements OnInit {
  data: Unit;
  @Input() selectedLessonId: any;
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  index: Number = 0;
  chapter_id: number;
  unit_id: number;
  lessons: any;
  activity_disabled = false;
  @ViewChild('lessonitem', {static: false}) lesson_item: LessonItemComponent;

  isActivated = false;
  activatable_chapter: any;
  chapter: any;
  
  selected_lesson: any;

  subscriptions = [];

  constructor(
    private viewContainerRef: ViewContainerRef,
    private elementRef: ElementRef,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private pageService: PageService,
    private userDB: UserdbService,
    private _mainDB: mainDB,
    private changeRef: ChangeDetectorRef,
    private learningPointsService: LearningPointsService,
    public messageService: MessageService,
    public dialog: MatDialog,
    public activateService: ActivateService,
  ) {
    this.subscriptions.push(
      ChapterListService.events.subscribe(r => {
        if (r === ChapterListService.EVENT_KNOWLEDGE_UPDATED) {
          this.changeRef.markForCheck();
        }
      })
    )
  }

  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.chapter_id = value.chapter;
      ChapterListService.getChapterById(this.chapter_id).then(c => 
        {
          this.chapter = c;
        });
      this.unitSelect(value.id);
    }));
  }

  unitSelect(_unit){
    this.unit_id = _unit;
    ChapterListService.getUnitById(this.chapter_id, _unit).then(data => {
      this.data = data;
      this.lessons = data.lessons;

      // Check is free
      this.isActivated = data.free === true;

      // Check is really activated
      if (!this.isActivated) {

        this.activatable_chapter = this.data.courseid;

        this.activateService.isActivated(this.activatable_chapter)
        .then((r: boolean) => {
          this.isActivated = r;
          this.initView(data);
        }).catch(e => {
          this.initView(data);
        });

      } else { this.initView(data); }
      if (this.lesson_item) {
        this.lesson_item.lessons = this.lessons;
        this.lesson_item.selected = this.selectedLessonId;
      }
      this.lesson_item.changeRef.markForCheck();
    })
  }

  initView(data) {
    this.activity_disabled = true;
    let tmp = List<Lesson>();
    let hasActivity: boolean;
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
      tmp = tmp.push(elem);
    });
    this.lessons = tmp;
    this.changeRef.markForCheck();

    this.selectedLessonId = 0;
    this.userDB.get(`settings`).then((r: any) => {
      if (r[`selectedLesson_${this.chapter_id}_${this.chapter_id}`] != undefined) {
        this.selectedLessonId = r[`selectedLesson_${this.chapter_id}_${this.chapter_id}`];
      }
        this.changeRef.markForCheck();
    });

    const backgroundHTML: any = document.getElementsByClassName('background')[0];
    // backgroundHTML.style.backgroundImage = 'none';
    /* const background_url = 'assets/data/' + this.chapter_id + '/background.jpg';
    // backgroundHTML.style.backgroundImage = 'url()';
    Common.isFileExist(this.http, background_url).then(() => {
      backgroundHTML.style.backgroundImage = 'url(' + background_url + ')';
      this.changeRef.markForCheck();
    }); */

    this.createBreadCrumb();

    this.lesson_item.lessons = this.lessons;
    this.lesson_item.selected = this.selectedLessonId;
    this.lesson_item.changeRef.markForCheck();

  }

  ngOnDestroy() {

    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });

    if (this.chapter_id == undefined ||
        (this.data == undefined && this.data.id == undefined) ||
        this.selectedLessonId == undefined ) { return true; }

    this.userDB.get(`settings`)
    .then((r: any) => {
      r[`selectedLesson_${this.chapter_id}_${this.data.id}`] = this.selectedLessonId;
      this.userDB.put(`settings`, r)
    }).catch(() => {
      const r = {};
      r[`selectedLesson_${this.chapter_id}_${this.data.id}`] = this.selectedLessonId;
      this.userDB.put(`settings`, r)
    });

    /* let backgroundHTML:any = document.getElementsByClassName('background')[0];
    backgroundHTML.style.backgroundImage = 'none'; */
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit');
  }

  ngOnChanges() {
    console.log('ngOnChanges');
  }

  ngAfterContentInit() {
    console.log('ngAfterContentInit');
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
    ChapterListService.getChapterById(this.chapter_id).then(c => {
      bc.push ( {name: c.name, url: `${c.id}`} );
      //bc.push ({name: this.data.name, url: `/unit/${c.id}/${this.data.id}`});
      this.pageService.updatePageBreadCrumb(bc);
    });
    this.changeRef.markForCheck();
  }

  LessonItemClicked(ev) {
    switch (ev[0]) {
      case 'lesson':
        this.selected_lesson = ev[1];
        break;
      case 'activation':
        this.activate();
        break;
    }
  }
  
  /* LessonItemClicked(ev) {
    switch (ev[0]) {
      case 'exam':
        this.startExam(ev[1]);
        break;
      case 'lesson':
        this.startLesson(ev[1]);
        break;
      case 'textbook':
        this.startTextBook(ev[1]);
        break;
      case 'activity':
        this.startActivities(ev[1]);
        break;
      case 'expand':
        this.expandedEvent(ev[1]);
        break;
      case 'activation':
        this.activate(this.unit_id);
        break;
    }
  } */

  startLesson() {
    this.learningPointsService.addEvent(LearningPointsService.EVENT_LESSON_VIEW);
    this.router.navigate(['lesson', this.chapter_id, this.data.id, this.selected_lesson.id ]);
    // this.callBack.emit(["lesson",this.chapter_id, this.data.id, id]);
  }

  startActivities() {
    if  (this.selected_lesson && this.selected_lesson.disabled) return;

    this.learningPointsService.addEvent(LearningPointsService.EVENT_ACTIVITY_VIEW);
    const a = ['activities', this.chapter_id, this.data.id ];
    if (this.selected_lesson.id !== undefined) { a.push(this.selected_lesson.id); }
    this.router.navigate(a);
    // this.callBack.emit(["lesson",this.chapter_id, this.data.id, id]);
  }

  startExam() {
    this.learningPointsService.addEvent(LearningPointsService.EVENT_EXAM_VIEW);
    // this.callBack.emit(["exam",this.chapter_id, this.data.id, id]);
    this.router.navigate(['quiz', this.chapter_id, this.data.id, this.selected_lesson.id ]);
  }

  startTextBook() {
    // this.callBack.emit(["textbook",this.chapter_id, this.data.id, id]);
    this.learningPointsService.addEvent(LearningPointsService.EVENT_TEXTBOOK_VIEW);
    this.router.navigate(['textbook', this.chapter_id, this.data.id, this.selected_lesson.id ]);
  }

  expandedEvent(e) {
    console.log(e);
    this.selectedLessonId = e;
  }

  startShortNote() {
    this.learningPointsService.addEvent(LearningPointsService.EVENT_SHORTNOTE_VIEW);
    this.router.navigate(['shortnote', this.chapter_id, this.data.id]);
  }

  activate() {
    const dialogRef = this.dialog.open(ActivateComponent, {width: '50vw'});
    dialogRef.componentInstance.chapter = this.activatable_chapter;
    dialogRef.componentInstance.name = this.data.name;
    dialogRef.componentInstance.description = this.data.name;
    dialogRef.componentInstance.price = this.data.price;

    const ds = dialogRef.afterClosed().subscribe((ret: any) => {
      this.isActivated = ret;
      this.changeRef.markForCheck();
      ds.unsubscribe();
    });
  }

  dummy() {}

  lessonExam() {
    this.router.navigate(['quiz', this.chapter_id ]);
  }

  /* startExam() {
    this.itemClick.emit(['exam', this.selected_lesson.id]);
  }
  startLesson() {
    this.itemClick.emit(['lesson', this.selected_lesson.id]);
  }
  startTextBook() {
    this.itemClick.emit(['textbook', this.selected_lesson.id]);
  }
  startActivities() {
    this.itemClick.emit(['activity', this.selected_lesson.id]);
  }
  expandedEvent() {
    this.itemClick.emit(['expand', this.selected_lesson.id]);
  } */

}

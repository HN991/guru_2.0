import { Component, OnInit, Input, Output, EventEmitter,
  ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { List } from 'immutable';
import { MessageService} from '../../../services/message.service';
import { Lesson } from '../../../models/lesson.model';
import { ActivatedRoute, Params } from '@angular/router';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

@Component({
  selector: 'home-lesson-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonItemComponent implements OnInit {

  @Input() lessons: List<Lesson>;
  @Input() chapter_id:number;
  @Input() selected: any;
  @Input() isUnitActive: boolean;

  disabled = 'disabled="disabled"';
  hasActivity = false;

  selected_lesson;

  grade:any;
  subject:any;

  @Output() itemClick = new EventEmitter();

  subscriptions = [];

  constructor(
    public messageService: MessageService,
    public ads: AppDefaultsService,
    private route: ActivatedRoute,
    public changeRef: ChangeDetectorRef  ) {

    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;
  }

  ngOnInit() {
    /* this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      let tmp = List<Lesson>();
      if(this.lessons){
        this.lessons.forEach((elem:Lesson) => {

          this.hasActivity = false;
          elem.content.forEach((cont:any) => {
            if (!this.hasActivity && (cont.type == "activity" || cont.type == "interactive") ){
              this.hasActivity = true;
              return;
            }
          });

          elem = elem.setDisabled( !this.hasActivity );
          tmp = tmp.push(elem);
        });
        this.lessons = tmp;
      }
      this.changeRef.markForCheck();
    })); */
  }

  ngAfterViewInit(): void {
    this.selected_lesson = undefined;
  }

  selectLessonById(id) {
    let ls = this.lessons.filter(x=>x.id==id);
    if (ls) {
      setTimeout(() => {
        //this.selectLesson(ls);        
      }, 500);
    }
  }

  selectLesson(lesson) {
    this.selected_lesson = lesson;
    this.itemClick.emit(['lesson', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, lesson]);
    this.changeRef.markForCheck();
  }

  popActivation(pop: boolean) {
    if (pop) { this.itemClick.emit(['activation']); }
  }

}

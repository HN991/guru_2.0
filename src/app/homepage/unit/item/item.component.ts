import { Component, OnInit, Input, Output, EventEmitter, 
  ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { List } from 'immutable';
import { MessageService} from '../../../services/message.service';
import { Lesson } from '../../../models/lesson.model';
import { Content } from '../../../services/coursedb.service';
import { Params, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'home-lesson-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonItemComponent implements OnInit {

  @Input() lessons: List<Lesson>;
  @Input() selected:any;
  @Input() isUnitActive:boolean;
  
  disabled:string = "disabled=\"disabled\"";
  hasActivity = false;

  @Output() itemClick = new EventEmitter();

  constructor(
    public messageService: MessageService, 
    private route: ActivatedRoute,
    public changeRef: ChangeDetectorRef  ) { }

  subscriptions = [];
  
  ngOnInit() {
   /*  this.subscriptions.push(this.route.params.subscribe((value: Params) => {
    
      let tmp = List<Lesson>();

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
      this.changeRef.markForCheck();

    })); */
    
  }

  startExam(id){
    this.itemClick.emit(['exam',id]);
  }
  startLesson(id){
    this.itemClick.emit(['lesson',id]);
  }
  startTextBook(id){
    this.itemClick.emit(['textbook',id]);
  }
  startActivities(id){
    this.itemClick.emit(['activity',id]);
  }
  expandedEvent(id){
    this.itemClick.emit(['expand',id]);
  }

  popActivation(pop:boolean){
    if (pop) this.itemClick.emit(['activation']);    
  }

}

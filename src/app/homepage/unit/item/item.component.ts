import { ChangeDetectionStrategy, Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { List } from 'immutable';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'home-lesson-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonItemComponent implements OnInit {

  @Input() lessons: List<any>;
  @Input() selected:any;

  @Output() itemClick = new EventEmitter();

  constructor(private messageService: MessageService) { }

  ngOnInit() {}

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



}

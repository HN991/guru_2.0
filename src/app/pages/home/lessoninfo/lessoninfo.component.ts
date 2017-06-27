import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { InfoContentComponentInterface } from '../info';
import { DB } from '../../../services/db.service';

@Component({
  selector: 'app-lessoninfo',
  templateUrl: './lessoninfo.component.html',
  styleUrls: ['./lessoninfo.component.scss']
})
export class LessoninfoComponent implements OnInit, InfoContentComponentInterface {
  @Input() data:any;
  @Input() selectedLessonId:any;
  @Output() callBack:EventEmitter<any> = new EventEmitter();
  private index:Number = 0;

  constructor(private db:DB) {
  }

  ngOnInit() {
  }

  startLesson(id:any){
    this.callBack.emit(["lesson",this.data.chapterid, this.data.id, id]);
  }

  startExam(id:any){
    this.callBack.emit(["exam",this.data.chapterid, this.data.id, id]);
  }

  startTextBook(id:any){
    this.callBack.emit(["textbook",this.data.chapterid, this.data.id, id]);
  }

  expandedEvent(eve){
    console.log(eve);
    //this.selectedLessonId = eve.id;
  }
}

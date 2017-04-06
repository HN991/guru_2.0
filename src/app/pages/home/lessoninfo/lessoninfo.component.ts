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
  @Output() callBack:EventEmitter<any> = new EventEmitter();
  
  constructor(private db:DB) { 
  }

  ngOnInit() {
    
  }

  startLesson(id:any){
    this.callBack.emit([this.data.chapterid, this.data.id, id]);
  }
}

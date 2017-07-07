import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { InfoContentComponentInterface } from '../info';
import { DB } from '../../services/db.service';

@Component({
  selector: 'app-unit',
  templateUrl: './unit.component.html',
  styleUrls: ['./unit.component.scss']
})
export class LessoninfoComponent implements OnInit, InfoContentComponentInterface {
  @Input() data:any = {lessons:[]};
  @Input() selectedLessonId:any;
  @Output() callBack:EventEmitter<any> = new EventEmitter();
  private index:Number = 0;

  constructor(private db:DB,
    private route: ActivatedRoute,
    private router: Router) {
  }

  ngOnInit() {
    this.route.params.subscribe((value:Params)=>{
        this.db.getUnitById(value.chapter, value.id).then(data => {
          this.data = data;
          this.data.chapterid = value.chapter;
        });
    });
  }

  startLesson(id:any){
    this.router.navigate(['/lesson', this.data.chapterid, this.data.id, id ]);
    //this.callBack.emit(["lesson",this.data.chapterid, this.data.id, id]);
  }

  startExam(id:any){
    //this.callBack.emit(["exam",this.data.chapterid, this.data.id, id]);
    this.router.navigate(['/quiz', this.data.chapterid, this.data.id, id ]);
  }

  startTextBook(id:any){
    //this.callBack.emit(["textbook",this.data.chapterid, this.data.id, id]);
    this.router.navigate(['/textbook', this.data.chapterid, this.data.id, id ]);
    
  }

  startShortNote(id:any){
    //this.callBack.emit(["textbook",this.data.chapterid, this.data.id, id]);
    this.router.navigate(['/shortnote', this.data.chapterid, this.data.id, id ]);
    
  }

  expandedEvent(eve){
    console.log(eve);
    //this.selectedLessonId = eve.id;
  }
}

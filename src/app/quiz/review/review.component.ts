import { Component, OnInit, Input, EventEmitter } from '@angular/core';
import { Question } from '../../services/chapter-question-bank.service';

@Component({
  selector: 'quiz-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.scss']
})
export class ReviewComponent implements OnInit {

  @Input() questions:Question[];
  showAnswers:boolean = false;
  emitter:EventEmitter<any> = new EventEmitter();

  constructor() { }

  ngOnInit() {
    /* this.questions.forEach((quest:Question) => {
      
    }); */
  }

  goBack(){
    this.emitter.emit(true);
  }

}

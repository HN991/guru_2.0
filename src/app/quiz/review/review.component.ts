import { Component, OnInit, Input, EventEmitter } from '@angular/core';
import { Question } from '../../services/chapter-question-bank.service';
import { MessageService} from '../../services/message.service';

@Component({
  selector: 'quiz-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.scss'],
})
export class ReviewComponent implements OnInit {

  @Input() questions:Question[];
  showAnswers:boolean = false;
  emitter:EventEmitter<any> = new EventEmitter();

  constructor(
    private messageService: MessageService
  ) { }

  ngOnInit() {
  }

  goBack(){
    this.emitter.emit(true);
  }

}

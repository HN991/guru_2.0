import { Component, OnInit, Input, Output, EventEmitter, ViewChildren, QueryList } from '@angular/core';
import {MdCheckboxModule} from '@angular/material';

@Component({
  selector: 'quiz-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class QuizViewComponent implements OnInit {
  @Input() question: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChildren('options') options: QueryList<MdCheckboxModule>;
  pattern: Array<Number>;
  constructor() { }

  ngOnInit() {
    this.pattern = [];
    if (this.question && this.question.userAnswer) this.question.userAnswer.forEach((element) => {
      this.options.toArray().forEach((elem: any) => {
        if (element.id == elem.value)elem.checked = true;
      });
    });
  }

  doChange(event){
    const target = event.source;
    const checkedIndex = parseInt(target.value);
    if (this.question.type == 'checkbox'){
      if (target.checked){
        this.question.userAnswer.push(checkedIndex);
        this.pattern.push(checkedIndex);
      }else{
        const index = this.question.userAnswer.indexOf(checkedIndex);
        if (index > -1){
          this.question.userAnswer.splice(index, 1);
        }
      }
    }else{
      this.options.toArray().forEach((elem: any) => {elem.checked = false; });
      target.checked = true;
      this.pattern.push(checkedIndex);
      this.question.userAnswer = [checkedIndex];
    }
  }

  submitAnswer(){
    this.question.lock = true;
    this.question.pattern = this.pattern;
    this.callBack.emit('submit');
  }

}

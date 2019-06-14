import { Component, OnInit, Input, Output, ChangeDetectionStrategy, ChangeDetectorRef,
  EventEmitter, ViewChildren, QueryList } from '@angular/core';
import { MatCheckboxModule, MatCheckbox } from '@angular/material';
import { Question } from '../../services/chapter-question-bank.service';

@Component({
  selector: 'quiz-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QuizViewComponent implements OnInit {
  @Input() question: Question;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChildren('options') options: QueryList<MatCheckboxModule>;
  pattern: Array<Number>;
  qnumber = ''

  constructor(public changeRef: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => {
      this.pattern = [];
      this.options.toArray().forEach((elem: any) => {
          elem.checked = false;
      });

      if (this.question && this.question.isAnswered) {
        this.question.userAnswer.forEach((element) => {
          this.options.toArray().forEach((elem: any) => {
            if (element == elem.value) {
              elem.checked = true;
            }
          });
        });
      }
    });
  }

  checkMyChild(i) {
    const o: MatCheckbox = <MatCheckbox>this.options.toArray()[i]
    o.checked = !o.checked;
    this.doChange({source: o});
  }

  doChange(event) {
    if (this.question.reviewMode) { return; }
    const target = event.source;
    const checkedIndex = parseInt(target.value);
    if (this.question.type == 'checkbox') {
      if (target.checked) {
        this.question.userAnswer.push(checkedIndex);
        this.pattern.push(checkedIndex);
      } else {
        const index = this.question.userAnswer.indexOf(checkedIndex);
        if (index > -1) {
          this.question.userAnswer.splice(index, 1);
        }
      }
    } else {
      this.options.toArray().forEach((elem: any) => {elem.checked = false; });
      target.checked = true;
      this.pattern.push(checkedIndex);
      this.question.userAnswer = [checkedIndex];
    }
    this.question.pattern = this.pattern;
    this.question.isAnswered = true;
  }

  submitAnswer() {
    this.question.lock = true;
    this.question.pattern = this.pattern;
    this.callBack.emit('submit');
  }

  goPrev() {
    this.callBack.emit('prev');
  }
  goNext() {
    this.callBack.emit('next');
  }
  goQuest(id) {
    this.callBack.emit(id);
  }

}

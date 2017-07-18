import { Component, OnInit, Input, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { IPageChangeEvent } from '@covalent/core';

@Component({
  selector: 'quiz-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  @Input() currentQuiz;
  @Input() quizCount;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @Input() call: EventEmitter<Object> = new EventEmitter();
  numbers = [];
  start= 0;
  count= 10;

  constructor() {
    this.call.subscribe(val => {
      const v: any = JSON.parse(val);
      if (v.key == 'update'){
        this.start = v.value;
        this.updateNumbers();
      }
    });
  }

  ngOnInit() {

  }

  ngAfterViewInit(){
  }

  updateNumbers(){
    this.numbers = [];
    const max = this.quizCount;
    //let max = Math.min(this.count, this.start+this.quizCount);
    //max = Math.min(max, this.quizCount);
    for (let i = 1; i < max; i++){
      this.numbers.push(i);
    }
  }

  showQuestion(number){
    this.currentQuiz = number;
    this.callBack.emit(number);
  }

  goPrev(){
    if (this.currentQuiz == 1) return;
    this.currentQuiz--;
    this.callBack.emit(this.currentQuiz);
  }

  goNext(){
    if (this.currentQuiz == this.quizCount - 1) return;
    this.currentQuiz++;
    this.callBack.emit(this.currentQuiz);
  }

  /*change(event: IPageChangeEvent): void {
    console.log(event);
    this.callBack.emit(event.page);
  }*/

}

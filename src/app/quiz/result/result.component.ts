import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'quiz-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.scss']
})
export class QuizResultComponent implements OnInit {
  @Input() data: any = { marks: '0', max_mark: '0', outof: '0/0', percentage: '0', tries: '0',
                    isPassed: false, feedback: 'ඔබ පරීක්ෂණයෙන් අසමත් වී ඇත' };
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  result= '';

  constructor() { }

  ngOnInit() {
  }

  doRetry(){
    this.callBack.emit('retry');
  }

  doOK(){
    this.callBack.emit('ok');
  }

}

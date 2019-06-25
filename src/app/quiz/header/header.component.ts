import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef,
         OnInit, AfterViewInit, OnDestroy} from '@angular/core';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'quiz-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuizHeaderComponent implements OnInit, AfterViewInit, OnDestroy {
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @Input() numbers;
  @Input() reviewMode:boolean;
  @Input() timer = {timerAvailable: false, timerLength: 0};
  _timer: any = 0;
  timerCurrent = 0;
  time = '';
  // exitbtn = "";

  constructor(private changeRef: ChangeDetectorRef, public messageService: MessageService) {
    // this.exitbtn = MessageService.get('quit_2');
  }

  ngOnInit() {}

  ngAfterViewInit() {}

  ngOnDestroy() {
    this.stopTimer();
  }

  @Input() stopTimer() {
    clearInterval(this._timer);
  }

  @Input() startTimer() {
    if (this.timer.timerAvailable) {
      this._timer = setInterval(() => {this.tick(); }, 1000);
    }
    this.tick();
  }

  submitAnswer() {
    this.callBack.emit('submit');
  }

  tick() {
    const t = this.timer.timerLength - this.timerCurrent;
    const h = Math.floor(t / 3600);
    const m = Math.floor((t - (h * 3600)) / 60);
    const s = t - ((h * 3600) + (m * 60));

    this.time = (h > 0 ? this.pad(h) + ':' : '') + this.pad(m) + ':' + this.pad(s);

    if (t == 0) {
      this.callBack.emit('timeout');
      clearInterval(this._timer);
    }
    this.timerCurrent++;
    this.changeRef.markForCheck();
  }

  pad(str) {
    return '00'.substring(0, 2 - str.toString().length) + str.toString();
  }

  exit() {
    this.callBack.emit('exit');
  }

}

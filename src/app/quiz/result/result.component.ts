import { Component, OnInit, Input, Output, ViewChild, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { EndComponent } from '../../lesson/dialogs/end/end.component';
import { MessageService} from '../../services/message.service';

@Component({
  selector: 'quiz-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuizResultComponent implements OnInit {
  @Input() data: any = { marks: '0', max_mark: '0', outof: '0/0', percentage: '0', tries: '0',
                    isPassed: false, feedback: this.messageService.get('you_failed')};
  @Input() chapterid: number;
  @Input() unitid = 0;
  @Input() lessonid = 0;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  result = '';

  @ViewChild('slideEnd', {static: false}) slideEnd: EndComponent;

  constructor(
    private changeRef: ChangeDetectorRef,
    public messageService: MessageService
  ) { }

  ngOnInit() {
  }

  update() {
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('results');
    const parentElementHeight = bg.parentElement.parentElement.clientHeight;
    const parentElementWidth = bg.parentElement.parentElement.clientWidth;
    this.slideEnd.heading = undefined;
    this.slideEnd.updateButtons((this.data.marks * 100 / this.data.max_mark) > 69 ? 'shortnote' : 'lesson');
    this.slideEnd.slideScale(parentElementHeight - 100, parentElementWidth);
    this.changeRef.markForCheck();
  }

  doRetry() {
    this.callBack.emit('retry');
  }

  doOK() {
    this.callBack.emit('ok');
  }

}

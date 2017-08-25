import { Component, OnInit, Input, Output, EventEmitter,
ChangeDetectionStrategy } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';

@Component({
  selector: 'app-yes-no-type2',
  templateUrl: './yes-no-type2.component.html',
  styleUrls: ['./yes-no-type2.component.scss']
})
export class YesNoType2Component  implements ContentComponentInterface, OnInit {

   @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  answerd;
  correct = null;

  constructor() { }

  ngOnInit() {}
  ngAfterViewInit() {
    setTimeout(() => {
      this.callBack.emit({loaded: true});
    });
  }

  answer(i){
    this.answerd = i;
  }

  check(){
    this.correct = (this.answerd == this.data.data.correct);
  }

  end(){
    this.callBack.emit({adaptive: true, result: true});
  }

  end_goback(){
    this.callBack.emit({adaptive: true, result: false});
  }

}

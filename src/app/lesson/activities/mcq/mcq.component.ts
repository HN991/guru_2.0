import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';

@Component({
  selector: 'app-mcq',
  templateUrl: './mcq.component.html',
  styleUrls: ['./mcq.component.scss']
})
export class McqComponent implements ContentComponentInterface, OnInit {
  @Input() data: any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();

  constructor() { }

  ngOnInit() {
      this.callBack.emit({loaded:true});
  }

}

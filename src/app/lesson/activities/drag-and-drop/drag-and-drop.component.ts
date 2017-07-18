import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';

@Component({
  selector: 'app-drag-and-drop',
  templateUrl: './drag-and-drop.component.html',
  styleUrls: ['./drag-and-drop.component.scss']
})
export class DragAndDropComponent implements ContentComponentInterface, OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();

  constructor() { }

  ngOnInit() {
      setTimeout(() => {
      this.callBack.emit({loaded: true});
    });
  }



}
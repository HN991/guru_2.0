import { ChangeDetectionStrategy, Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { List } from 'immutable';

@Component({
  selector: 'sidebar-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemListComponent implements OnInit {

  @Input() items: List<any>;
  @Input() selected:any;
  @Input() icon:boolean;
  @Input() elementID:string;

  @Output() itemClicked = new EventEmitter();

  constructor() { }

  ngOnInit() {
  }

  itemClick(id){
    this.itemClicked.emit(id);
  }
}

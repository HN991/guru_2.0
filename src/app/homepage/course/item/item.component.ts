import { ChangeDetectionStrategy, Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { List } from 'immutable';

@Component({
  selector: 'home-units-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemComponent implements OnInit {

  @Input() units: List<any>;
  @Input() selected: any;

  @Output() unitClicked = new EventEmitter();

  constructor() { }

  ngOnInit() {
  }

  unitClick(id) {
    this.unitClicked.emit(id);
  }

}

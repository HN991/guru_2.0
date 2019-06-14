import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { List } from 'immutable';
import { UserdbService } from '../../../services/userdb.service';

@Component({
  selector: 'sidebar-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemListComponent implements OnInit {

  @Input() items: List<any>;
  @Input() selected: any;
  @Input() icon: boolean;
  @Input() elementID: string;

  @Output() itemClicked = new EventEmitter();

  constructor(private changeRef: ChangeDetectorRef, private userDB: UserdbService) {
    userDB.knowledgeEvents.subscribe(r => {
      this.changeRef.markForCheck();
    });
  }

  ngOnInit() {
  }

  update() {
    this.changeRef.markForCheck();
  }

  itemClick(id) {
    this.itemClicked.emit(id);
  }
}

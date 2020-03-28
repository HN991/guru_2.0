import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { List } from 'immutable';
import { Common } from '../../../services/common';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';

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

  constructor(
    private changeRef: ChangeDetectorRef,
    public ads: AppDefaultsService,
    ) {
    Common.knowledgeEvents.subscribe(r => {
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

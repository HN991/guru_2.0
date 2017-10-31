import { ChangeDetectionStrategy,Component, OnInit, Input } from '@angular/core';
import { Chapter } from '../../../services/coursedb.service';

import { List } from 'immutable';

@Component({
  selector: 'app-chapter-list',
  templateUrl: './chapter-list.component.html',
  styleUrls: ['./chapter-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChapterListComponent implements OnInit {

  @Input() chapters: List<Chapter>;

  constructor() { }

  ngOnInit() {
  }

}

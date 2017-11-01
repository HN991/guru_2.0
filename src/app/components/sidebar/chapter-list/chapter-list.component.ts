import { ChangeDetectionStrategy,Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Chapter } from '../../../models/chapter.model';

import { List } from 'immutable';

@Component({
  selector: 'app-chapter-list',
  templateUrl: './chapter-list.component.html',
  styleUrls: ['./chapter-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChapterListComponent implements OnInit {

  @Input() chapters: List<Chapter>;
  @Input() selectedChapter: Chapter;

  @Output() chapterClicked = new EventEmitter();

  constructor() { }

  ngOnInit() {
  }

  chapterClick(chapterId){
    this.chapterClicked.emit(chapterId);
  }
}

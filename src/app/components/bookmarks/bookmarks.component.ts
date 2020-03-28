import { Component, AfterViewInit, Output, EventEmitter,
ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { BookmarkService } from './service/bookmark.service';
import { Router, ActivatedRoute, Params, NavigationExtras } from '@angular/router';
import { MessageService } from '../../services/message.service';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

@Component({
  selector: 'app-bookmarks',
  templateUrl: './bookmarks.component.html',
  styleUrls: ['./bookmarks.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookmarksComponent implements AfterViewInit {

  @Output() callBack: EventEmitter<any> = new EventEmitter();
  allBookmarks = [];

  grade:any;
  subject:any;

  constructor(
    private bookmarkService: BookmarkService,
    public messageService: MessageService,
    public ads: AppDefaultsService,
    private router: Router,
    private changeRef: ChangeDetectorRef
  ) {
    this.bookmarkService.events.subscribe(e => {
      this.changeRef.markForCheck();
    });
    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;
  }

  ngAfterViewInit() {
    this.bookmarkService.getAllBookmarks().then((data: any) => {
      this.allBookmarks = data;
      this.changeRef.markForCheck();
    }).catch(r => console.log(r));
  }

  goto(index: number) {
    this.bookmarkService.getBookmark(index).then((result: any) => {
      console.log(result);
      this.callBack.emit('hide_bookmarks');
      if (result.data.type == 'lesson') {
        this.router.navigate([`${result.data.url}/${result.data.slide}/` + Date.now()]);
      } else {
        this.router.navigate([`${result.data.url}/` + Date.now()]);
      }
    }).catch(r => console.log(r));
  }

  remove(index: number) {
    this.bookmarkService.remove(index);
  }

}

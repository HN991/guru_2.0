import { Component, AfterViewInit, Output, EventEmitter } from '@angular/core';
import { BookmarkService } from './service/bookmark.service';
import { Router, ActivatedRoute, Params, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-bookmarks',
  templateUrl: './bookmarks.component.html',
  styleUrls: ['./bookmarks.component.scss']
})
export class BookmarksComponent implements AfterViewInit {

  @Output() callBack: EventEmitter<any> = new EventEmitter();
  allBookmarks = [];

  constructor(
    private bookmarkService: BookmarkService,
    private router: Router
  ) { }

  ngAfterViewInit() {
    this.bookmarkService.getAllBookmarks().then((data: any) => {
      this.allBookmarks = data;
    }).catch(r=>console.log(r));
  }

  goto(index: number){
    this.bookmarkService.getBookmark(index).then((result: any) => {
      console.log(result);
      this.callBack.emit('hide_bookmarks');
      if (result.data.type == 'lesson'){
        this.router.navigate([`${result.data.url}/${result.data.slide}/`+Date.now()]);
      }
    }).catch(r=>console.log(r));
  }

  remove(index: number){
    this.bookmarkService.remove(index);
  }

}

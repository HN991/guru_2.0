import { Component, OnInit } from '@angular/core';
import { BookmarkService } from './service/bookmark.service';
import { Router, ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-bookmarks',
  templateUrl: './bookmarks.component.html',
  styleUrls: ['./bookmarks.component.scss']
})
export class BookmarksComponent implements OnInit {

  allBookmarks = [];

  constructor(
    private bookmarkService:BookmarkService,
    private router: Router
  ) { }

  ngOnInit() {
    this.bookmarkService.getAllBookmarks().then((data:any) => this.allBookmarks = data )
  }

  goto(link:string){
    this.router.navigate([link]);
  }

  remove(index:number){
    this.bookmarkService.remove(index)
  }

}

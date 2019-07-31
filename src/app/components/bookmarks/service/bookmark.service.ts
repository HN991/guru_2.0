import { Injectable, EventEmitter } from '@angular/core';
import { UserdbService } from '../../../services/userdb.service';

import { MatDialog } from '@angular/material';
import { AddDialogComponent } from './add-dialog/add-dialog.component';

export class Bookmark {
  name: string;
  data: any;
  constructor(_name: string, _data: any) {
    this.name = _name;
    this.data = _data;
  };
}

@Injectable()
export class BookmarkService {
  private static bookmarks: Bookmark[];
  public events: EventEmitter<any> = new EventEmitter();

  tmpData: any = false;
  tmpName: string = null;

  constructor(public dialog: MatDialog, private userDB: UserdbService) {
  }

  public getAllBookmarks() {
    return new Promise((resolve, reject) => {
      if (BookmarkService.bookmarks != undefined && BookmarkService.bookmarks.length > 0) {
        resolve(BookmarkService.bookmarks);
      } else {
        this.userDB.get('bookmarks').then((result: any) => {
          BookmarkService.bookmarks = result.data;
          resolve(BookmarkService.bookmarks);
        }, error => {
          console.log(error);
          BookmarkService.bookmarks = [];
          resolve([]);
        }).catch(r => console.log(r));
      }
    });
  }

  public getBookmark(index: number) {
    return new Promise((resolve, reject) => {
      this.getAllBookmarks().then((result: Bookmark[]) => {
        if (result.length > index) {
          resolve(result[index]);
        } else {
          resolve(false);
        }
      }).catch(r => console.log(r));
    });
  }

  private append(name: string, link: any) {
  }

  public setData(data: any, defaultName: string = '') {
    this.tmpData = data;
    this.tmpName = defaultName;
  }

  public add(ret:Function = undefined) {
    if (!this.tmpData || this.tmpName == null) {
      console.log(`No data or name found ${JSON.stringify(this.tmpData)}  ${this.tmpName}`);
      return;
    }
    const dialogRef = this.dialog.open(AddDialogComponent);
    dialogRef.componentInstance.defaultValue = this.tmpName;
    const ds = dialogRef.afterClosed().subscribe(val => {
      if (val) {
        BookmarkService.bookmarks.push(new Bookmark(val, this.tmpData));
        this.userDB.put('bookmarks', {data: BookmarkService.bookmarks});
        this.events.emit('ADDED');
      }
      if (ret) ret(val);
      ds.unsubscribe();
    });
  }

  public remove(index) {
    BookmarkService.bookmarks.splice(index, 1);
    this.userDB.put('bookmarks', {data: BookmarkService.bookmarks});
    this.events.emit('REMOVED');
  }

  public clear() {
    this.userDB.put('bookmarks', {data: []});
    this.events.emit('CLEAR');
  }

}

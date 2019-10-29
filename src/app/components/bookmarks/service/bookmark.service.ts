import { Injectable, EventEmitter } from '@angular/core';

import { MatDialog } from '@angular/material';
import { AddDialogComponent } from './add-dialog/add-dialog.component';
import { WebreqService } from 'src/app/services/webreq.service';
import { isArray } from 'util';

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

  constructor(
    public dialog: MatDialog, 
    private webReq: WebreqService,
    ) {
  }

  public getAllBookmarks() {
    return new Promise((resolve, reject) => {
      if (BookmarkService.bookmarks != undefined && BookmarkService.bookmarks.length > 0) {
        resolve(BookmarkService.bookmarks);
      } else {
        
        this.webReq.get_user_settings('BOOKMARKS').then((result: any) => {
          if (result.status == true && isArray(result.data)){
            try {
              BookmarkService.bookmarks = JSON.parse(result.data[0].value);
              resolve(BookmarkService.bookmarks); 
            } catch (error) {
              BookmarkService.bookmarks = [];
              resolve([]);
            }
          } else {
            BookmarkService.bookmarks = [];
            resolve([]);
          }
        }).catch(error => {
          console.log(error);
          BookmarkService.bookmarks = [];
          resolve([]);
        })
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
        this.webReq.set_user_settings('BOOKMARKS', 'data', JSON.stringify(BookmarkService.bookmarks))
        this.events.emit('ADDED');
      }
      if (ret) ret(val);
      ds.unsubscribe();
    });
  }

  public remove(index) {
    BookmarkService.bookmarks.splice(index, 1);
    this.webReq.set_user_settings('BOOKMARKS', 'data', JSON.stringify(BookmarkService.bookmarks))
    this.events.emit('REMOVED');
  }

  public clear() {
    this.webReq.set_user_settings('BOOKMARKS', 'data', JSON.stringify([]))
    this.events.emit('CLEAR');
  }

}

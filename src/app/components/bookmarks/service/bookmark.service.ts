import { Injectable } from '@angular/core';
import { UserdbService } from '../../../services/userdb.service';

import { MdDialog, MdDialogRef } from '@angular/material';
import { AddDialogComponent } from './add-dialog/add-dialog.component';

export class Bookmark {
  name: string;
  data: any;
  constructor(_name: string, _data: any){
    this.name = _name;
    this.data = _data;
  };
}

@Injectable()
export class BookmarkService {
  private static bookmarks: Bookmark[];

  tmpData: any = false;
  tmpName: string = null;

  private static userDB:UserdbService;

  constructor(public dialog: MdDialog) {
    UserdbService.getInstance().then((inst:UserdbService)=>{
      BookmarkService.userDB = inst;
    }).catch(r=>console.log(r));
  }

  public getAllBookmarks(){
    return new Promise((resolve, reject) => {
      if (BookmarkService.bookmarks != undefined && BookmarkService.bookmarks.length > 0){
        resolve(BookmarkService.bookmarks);
      } else {
        UserdbService.getInstance().then((inst:UserdbService)=>{
          BookmarkService.userDB = inst;
          inst.get('bookmarks').then((result:any) => {
            BookmarkService.bookmarks = result.data;
            resolve(BookmarkService.bookmarks);
          }, error => {
            console.log(error);
            BookmarkService.bookmarks = [];
            resolve([]);
          }).catch(r=>console.log(r));
        }).catch(r=>console.log(r));
      }
    });
  }

  public getBookmark(index: number){
    return new Promise((resolve, reject) => {
      this.getAllBookmarks().then((result: Bookmark[]) => {
        if (result.length > index)
          resolve(result[index]);
        else
          resolve(false);
      }).catch(r=>console.log(r));
    });
  }

  private append(name: string, link: any){
  }

  public setData(data: any, defaultName: string = ''){
    this.tmpData = data;
    this.tmpName = defaultName;
  }

  public add(){
    if (!this.tmpData || this.tmpName == null){
      console.log(`No data or name found ${JSON.stringify(this.tmpData)}  ${this.tmpName}`);
      return;
    }
    const dialogRef = this.dialog.open(AddDialogComponent);
    dialogRef.componentInstance.defaultValue = this.tmpName;
    let ds = dialogRef.afterClosed().subscribe(val => {
      if (val) {
        BookmarkService.bookmarks.push(new Bookmark(val, this.tmpData));
        BookmarkService.userDB.put('bookmarks', {data: BookmarkService.bookmarks});
      }
      ds.unsubscribe();
    });
  }

  public remove(index){
    BookmarkService.bookmarks.splice(index, 1);
    BookmarkService.userDB.put('bookmarks', {data: BookmarkService.bookmarks});
  }

  public clear(){
    BookmarkService.userDB.put('bookmarks', {data: []});
  }

}
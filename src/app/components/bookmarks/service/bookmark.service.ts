import { Injectable } from '@angular/core';
import { UserdbService }       from '../../../services/userdb.service';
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
  bookmarks: Bookmark[];

  tmpData: any = false;
  tmpName: string = null;

  constructor(private userDB: UserdbService, public dialog: MdDialog) {
    this.getAllBookmarks();
  }

  public getAllBookmarks(){
    return new Promise((resolve, reject) => {
      if (this.bookmarks){
        resolve(this.bookmarks);
      } else {
        this.userDB.get('bookmarks').then((result:any) => {
          this.bookmarks = result.data;
          resolve(this.bookmarks);
        }, error => {
          console.error(error);
          resolve([]);
        });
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
      });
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
        this.bookmarks.push(new Bookmark(val, this.tmpData));
        this.userDB.put('bookmarks', {data: this.bookmarks});
      }
      ds.unsubscribe();
    });
  }

  public remove(index){
    this.bookmarks.splice(index, 1);
    this.userDB.put('bookmarks', {data: this.bookmarks});
  }

  public clear(){
    this.userDB.put('bookmarks', {data: []});
  }

}
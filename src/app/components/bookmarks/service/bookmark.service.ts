import { Injectable } from '@angular/core';
import { PouchDBService }       from '../../../services/pouchdbservice.service';
import { MdDialog, MdDialogRef } from '@angular/material';
import { AddDialogComponent } from './add-dialog/add-dialog.component';

export class Bookmark {
  name:string;
  link:string;
  constructor(_name:string, _link:string){
    this.name = _name;
    this.link = _link;
  };
}


@Injectable()
export class BookmarkService {
  bookmarks:Bookmark[];

  constructor(private userDB:PouchDBService, public dialog: MdDialog) {
    this.getAllBookmarks();
  }

  public getAllBookmarks(){
    return new Promise((resolve, reject) => {
      if (this.bookmarks){
        resolve(this.bookmarks);
      } else {
        this.userDB.get("bookmarks").then((result) => {
          this.bookmarks = result.data;
          resolve(this.bookmarks);
        }, error => {
          console.error(error);
          resolve([]);
        });
      }
    });
  }

  private append(name:string, link:any){
    this.bookmarks.push(new Bookmark(name, link));
    this.userDB.put("bookmarks", {data:this.bookmarks});
  }

  public add(data:any, defaultName = ""){
    let dialogRef = this.dialog.open(AddDialogComponent);
    dialogRef.componentInstance.defaultValue = defaultName;
    dialogRef.afterClosed().subscribe(name => {
      this.append(name, data);
    });
  }

  public remove(index){
    this.bookmarks.splice(index,1);
    this.userDB.put("bookmarks", {data:this.bookmarks});
  }

  public clear(){
    this.userDB.put("bookmarks", {data:[]});
  }

}
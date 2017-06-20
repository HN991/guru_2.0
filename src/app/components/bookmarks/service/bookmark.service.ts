import { Injectable } from '@angular/core';
import { PouchDBService }       from '../../../services/pouchdbservice.service';
import { MdDialog, MdDialogRef } from '@angular/material';
import { AddDialogComponent } from './add-dialog/add-dialog.component';

@Injectable()
export class BookmarkService {
  bookmarks = {data:[]};

  constructor(private userDB:PouchDBService, public dialog: MdDialog) { }

  private getAllBookMarks(){
    return new Promise((resolve, reject) => {
      this.userDB.get("bookmarks").then((result) => {
        resolve(result);
        this.bookmarks = result;
      }, error => {
        console.error(error);
        resolve({data:[]});
      });
    });
  }

  private appendBookMark(name:string, link:any){
    this.getAllBookMarks().then( (data:any) => {
      data.data.push({"name":name, "link":link});
      this.userDB.put("bookmarks", data);
    })
  }

  public addBookMark(data:any, defaultName = ""){
    let dialogRef = this.dialog.open(AddDialogComponent);
    dialogRef.componentInstance.defaultValue = defaultName;
    dialogRef.afterClosed().subscribe(name => {
      this.appendBookMark(name, data);
    });
  }

}
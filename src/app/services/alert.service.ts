import { Injectable, Component, OnInit, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Injectable()
export class AlertService {
  private static dialog: MdDialog
  constructor(private _dialog: MdDialog) {
    AlertService.dialog = this._dialog;
  }

  static info(title:string, message:string){
    return this.popup(title, message, "info");
  }

  static error(title:string, message:string){
    return this.popup(title, message, "error");
  }

  static alert(title:string, message:string){
    return this.popup(title, message, "warning");
  }

  private static popup(title:string, message:string, icon:string = "info"){
    return new Promise((resolve, reject) => {
      const dialogRef = this.dialog.open(AlertDialogComponent);
      dialogRef.componentInstance.title = title;
      dialogRef.componentInstance.message = message;
      dialogRef.componentInstance.icon = icon;
      let ds = dialogRef.afterClosed().subscribe(val => {
        resolve (val);
        ds.unsubscribe();
      });
    });
  }

  private static _progressDialogRef:MdDialogRef<any>;
  public static showProgress(mode = "indeterminate"){
    this._progressDialogRef = this.dialog.open(AlertProgressComponent);
    this._progressDialogRef.componentInstance.mode = mode;
    let ds = this._progressDialogRef.afterClosed().subscribe(val => {
      ds.unsubscribe();
    });
    return this._progressDialogRef;
  }

  public static updateProgress(value){
    this._progressDialogRef.componentInstance.value = value;
  }



}


@Component({
  selector: 'alert-dialog',
  templateUrl: './alert/alert.service.dialog.html',
  styles:["#cancel{ backoground-color: #ff00ff; }"]
})
export class AlertDialogComponent implements OnInit {
  public title = '';
  public message = '';
  public icon = '';

  constructor(public dialogRef: MdDialogRef<AlertDialogComponent>) { }

  ngOnInit() {
  }
}


@Component({
  selector: 'alert-dialog',
  templateUrl: './alert/alert.progress.service.dialog.html',
  styles:["#cancel{ backoground-color: #ff00ff; }"]
})
export class AlertProgressComponent implements OnInit {
  public mode = ''; // determinate, indeterminate, buffer, query
  public value = 0;

  constructor(public dialogRef: MdDialogRef<AlertDialogComponent>) { }

  ngOnInit() {
  }
}

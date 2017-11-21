import { Injectable, Component, OnInit, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Injectable()
export class AlertService {
  private static dialog: MdDialog

  public static ICON_INFO = "info";
  public static ICON_ERROR = "error";
  public static ICON_WARNING = "warning";

  public static BTN_OK      = "හරි";
  public static BTN_CONFIRM = "එකඟයි";
  public static BTN_YES     = "ඔව්";
  public static BTN_NOTCONFIRM     = "එකඟ නොවේ";
  public static BTN_NO      = "නැත";
  public static BTN_CANCEL  = "අවලංගු කරන්න";
  public static BTN_RETRY   = "නැවත උත්සාහ කරන්න";
  
  constructor(private _dialog: MdDialog) {
    AlertService.dialog = this._dialog;
  }

  static info(title:string, message:string, buttons:Array<string> = [AlertService.BTN_OK, AlertService.BTN_CANCEL]){
    return this.popup(title, message, this.ICON_INFO, buttons);
  }

  static error(title:string, message:string, buttons:Array<string> = [AlertService.BTN_OK]){
    return this.popup(title, message, this.ICON_ERROR, buttons);
  }

  static alert(title:string, message:string, buttons:Array<string> = [AlertService.BTN_OK]){
    return this.popup(title, message, this.ICON_WARNING, buttons);
  }


  private static popup(title:string, message:string, icon:string = "info", buttons:Array<string> = [AlertService.BTN_OK, AlertService.BTN_CANCEL]){
    return new Promise((resolve, reject) => {
      const dialogRef = this.dialog.open(AlertDialogComponent);
      dialogRef.componentInstance.title = title;
      dialogRef.componentInstance.message = message;
      dialogRef.componentInstance.icon = icon;
      dialogRef.componentInstance.buttons = buttons;
      let ds = dialogRef.afterClosed().subscribe(val => {
        resolve (val);
        ds.unsubscribe();
      });
    });
  }

  private static _progressDialogRef:MdDialogRef<any>;
  public static showProgress(text = "", mode = "indeterminate"){
    this._progressDialogRef = this.dialog.open(AlertProgressComponent, {disableClose:true});
    this._progressDialogRef.componentInstance.mode = mode;
    this._progressDialogRef.componentInstance.text = text;
    let ds = this._progressDialogRef.afterClosed().subscribe(val => {
      ds.unsubscribe();
    });
    return this._progressDialogRef;
  }

  public static closeProgress(){
    if (this._progressDialogRef) this._progressDialogRef.close();
  }

  public static updateProgress(value){
    this._progressDialogRef.componentInstance.value = value;
  }



}


@Component({
  selector: 'alert-dialog',
  templateUrl: './alert.service.dialog.html',
  styleUrls:['./alert.service.scss']
})
export class AlertDialogComponent implements OnInit {
  public title = '';
  public message = '';
  public icon = '';
  public buttons:Array<string> = [AlertService.BTN_OK, AlertService.BTN_CANCEL];
  public iconColor = 'tc-blue-600';
  
  constructor(public dialogRef: MdDialogRef<AlertDialogComponent>) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    switch (this.icon){
      case AlertService.ICON_INFO:
        this.iconColor = "tc-blue-600";
        break;
      case AlertService.ICON_ERROR:
        this.iconColor = "tc-red-600";
        break;
      case AlertService.ICON_WARNING:
        this.iconColor = "tc-amber-600";
        break;
    }
  }
}


@Component({
  selector: 'alert-dialog',
  templateUrl: './alert.progress.service.dialog.html',
  styleUrls:['./alert.service.scss']
})
export class AlertProgressComponent implements OnInit {
  public mode = ''; // determinate, indeterminate, buffer, query
  public text = '';
  public value = 0;

  constructor(public dialogRef: MdDialogRef<AlertDialogComponent>) { }

  ngOnInit() {
  }
}

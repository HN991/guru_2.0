import { Injectable, Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material';
import { MessageService } from '../../services/message.service';
import { Common } from '../common';

@Injectable()
export class AlertService {
  private static dialog: MatDialog

  public static ICON_INFO = 'info';
  public static ICON_ERROR = 'error';
  public static ICON_WARNING = 'warning';

  public static BTN_OK      = MessageService.get('ok');
  public static BTN_CONFIRM = MessageService.get('confirm_2');
  public static BTN_YES     = MessageService.get('yes');
  public static BTN_NOTCONFIRM     = MessageService.get('not_confirm');
  public static BTN_NO      = MessageService.get('no');
  public static BTN_CANCEL  = MessageService.get('cancel');
  public static BTN_RETRY   = MessageService.get('retry');

  private static _progressDialogRef: MatDialogRef<any>;

  constructor(private _dialog: MatDialog , public messageService: MessageService) {
    AlertService.dialog = this._dialog;
  }
  
  static info(title: string, message: string, buttons: Array<string> = [AlertService.BTN_OK, AlertService.BTN_CANCEL]) {
    return this.popup(title, message, this.ICON_INFO, buttons);
  }

  static error(title: string, message: string, buttons: Array<string> = [AlertService.BTN_OK]) {
    return this.popup(title, message, this.ICON_ERROR, buttons);
  }

  static alert(title: string, message: string, buttons: Array<string> = [AlertService.BTN_OK]) {
    return this.popup(title, message, this.ICON_WARNING, buttons);
  }

  private static popup(title: string, message: string, icon: string = 'info', buttons: Array<string> = [AlertService.BTN_OK, AlertService.BTN_CANCEL]) {
    return new Promise((resolve, reject) => {
      const dialogRef = this.dialog.open(AlertDialogComponent, { width: Common.variables.isMobile ? '80vw' : '40vw' });
      dialogRef.componentInstance.title = title;
      dialogRef.componentInstance.message = message;
      dialogRef.componentInstance.icon = icon;
      dialogRef.componentInstance.buttons = buttons;
      const ds = dialogRef.afterClosed().subscribe(val => {
        resolve (val);
        ds.unsubscribe();
      });
    });
  }
  public static showProgress(text = '', mode = 'indeterminate') {
    //if (this._progressDialogRef) return;
    const _progressDialogRef = this.dialog.open(AlertProgressComponent, {disableClose: true, panelClass: 'alert-progress-panel'});
    _progressDialogRef.componentInstance.mode = mode;
    _progressDialogRef.componentInstance.text = text;
    const ds = _progressDialogRef.afterClosed().subscribe(val => {
      ds.unsubscribe();
    });
    return _progressDialogRef;
  }

  public static closeProgress(_dialogRef) {
    if (_dialogRef != undefined) _dialogRef.close();
  }

  /* public static closeProgress() {
    if (this._progressDialogRef) { 
      this._progressDialogRef.close();
    }
  } */

  public static updateProgress(value) {
    this._progressDialogRef.componentInstance.value = value;
  }

}


@Component({
  selector: 'alert-dialog',
  templateUrl: './alert.service.dialog.html',
  styleUrls: ['./alert.service.scss']
})
export class AlertDialogComponent implements OnInit {
  public title = '';
  public message = '';
  public icon = '';
  public buttons: Array<string> = [AlertService.BTN_OK, AlertService.BTN_CANCEL];
  public iconColor = 'tc-blue-600';

  constructor(public dialogRef: MatDialogRef<AlertDialogComponent>) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    switch (this.icon) {
      case AlertService.ICON_INFO:
        this.iconColor = 'tc-blue-600';
        break;
      case AlertService.ICON_ERROR:
        this.iconColor = 'tc-red-600';
        break;
      case AlertService.ICON_WARNING:
        this.iconColor = 'tc-amber-600';
        break;
    }
  }
}


@Component({
  selector: 'alert-dialog',
  templateUrl: './alert.progress.service.dialog.html',
  styleUrls: ['./alert.service.scss']
})
export class AlertProgressComponent implements OnInit {
  public mode = ''; // determinate, indeterminate, buffer, query
  public text = '';
  public value = 0;

  constructor(public dialogRef: MatDialogRef<AlertDialogComponent>) { }

  ngOnInit() {
  }
}

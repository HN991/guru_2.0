import { Injectable, Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material';
import { MessageService } from '../../services/message.service';
import { Common } from '../common';

@Injectable()
export class AlertService {
  private dialog: MatDialog

  public ICON_INFO = 'info';
  public ICON_ERROR = 'error';
  public ICON_WARNING = 'warning';

  public BTN_OK      = MessageService.get('ok');
  public BTN_CONFIRM = MessageService.get('confirm_2');
  public BTN_YES     = MessageService.get('yes');
  public BTN_NOTCONFIRM     = MessageService.get('not_confirm');
  public BTN_NO      = MessageService.get('no');
  public BTN_CANCEL  = MessageService.get('cancel');
  public BTN_RETRY   = MessageService.get('retry');

  private _progressDialogRef: MatDialogRef<any>;

  constructor(private _dialog: MatDialog , public messageService: MessageService) {
    this.dialog = this._dialog;
  }
  
  info(title: string, message: string, buttons: Array<string> = [this.BTN_OK, this.BTN_CANCEL]) {
    return this.popup(title, message, this.ICON_INFO, buttons);
  }

  error(title: string, message: string, buttons: Array<string> = [this.BTN_OK]) {
    return this.popup(title, message, this.ICON_ERROR, buttons);
  }

  alert(title: string, message: string, buttons: Array<string> = [this.BTN_OK]) {
    return this.popup(title, message, this.ICON_WARNING, buttons);
  }

  private popup(title: string, message: string, icon: string = 'info', buttons: Array<string> = [this.BTN_OK, this.BTN_CANCEL]) {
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
  public showProgress(text = '', mode = 'indeterminate') {
    //if (this._progressDialogRef) return;
    const _progressDialogRef = this.dialog.open(AlertProgressComponent, {disableClose: true, panelClass: 'alert-progress-panel'});
    _progressDialogRef.componentInstance.mode = mode;
    _progressDialogRef.componentInstance.text = text;
    const ds = _progressDialogRef.afterClosed().subscribe(val => {
      ds.unsubscribe();
    });
    return _progressDialogRef;
  }

  public closeProgress(_dialogRef) {
    if (_dialogRef != undefined) _dialogRef.close();
  }

  /* public closeProgress() {
    if (this._progressDialogRef) { 
      this._progressDialogRef.close();
    }
  } */

  public updateProgress(value) {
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
  public buttons: Array<string> = [this.alertService.BTN_OK, this.alertService.BTN_CANCEL];
  public iconColor = 'tc-blue-600';

  constructor(public dialogRef: MatDialogRef<AlertDialogComponent>, private alertService:AlertService) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    switch (this.icon) {
      case this.alertService.ICON_INFO:
        this.iconColor = 'tc-blue-600';
        break;
      case this.alertService.ICON_ERROR:
        this.iconColor = 'tc-red-600';
        break;
      case this.alertService.ICON_WARNING:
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

import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, EventEmitter } from '@angular/core';
import { MatDialogRef } from '@angular/material';
import { MessageService } from '../../services/message.service';
import { AddDialogComponent } from '../../components/bookmarks/service/add-dialog/add-dialog.component';
import { ActivateService } from './activate.service';
import { AlertService } from '../../services/alert/alert.service';
import { localDBService } from '../../services/localdb.service';
import { Common } from '../../services/common';

@Component({
  selector: 'app-activate',
  templateUrl: './activate.component.html',
  styleUrls: ['./activate.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivateComponent implements OnInit {
  public chapter: any;
  public name: string;
  public price: any;
  public description: string;
  private server_url = 'https://dvd.guru.lk/index.php/';

  public validSerial: boolean;
  public offlineActivation: boolean;
  public sms: string;
  public txtSerial: string;
  // public serial:any;
  public r: any;
  public c: any;
  public s: any;
  public k: any = null;

  constructor(
    public dialogRef: MatDialogRef<AddDialogComponent>,
    public messageService: MessageService,
    public activateService: ActivateService,
    private changeRef: ChangeDetectorRef,
    private localDBService: localDBService,
  ) { }

  ngOnInit() {
  }

  formatSerial(ev) {
    const text = ev.target.value.toUpperCase().replace(/-/g, '');
    const t = text.match(/.{1,4}/g);
    const x = t.join('-', t);
    this.txtSerial = x;
  }

  tryActivationSMS() {
    this.offlineActivation = false;
    const serial = this.txtSerial.toUpperCase().replace(/-/g, '');
    this.activateService.Activate(serial).then(ret => {
      this.c = ret.c;
      this.r = ret.r;
      this.s = ret.s;
      this.k = null;
      this.sms = ret.sms;
      if (ret.activated === true) {
        this.k = ret.k;
        this.finisheActivation(ret);
        Common.activationEvent.emit({action: 'ACTIVE', value: true});
        this.dialogRef.close(true);
      } else {
        // Try offline activation
        // AlertService.error(this.messageService.get('activationError'), `Activation Not success.`);
        this.offlineActivation = true;
        this.changeRef.markForCheck();
      }
    }).catch(ret => {
      if (ret.sms) {
        this.sms = ret.sms;
        this.c = ret.c;
        this.r = ret.r;
        this.s = ret.s;
        this.k = null;
        AlertService.error(this.messageService.get('activationError'), `${this.messageService.get('error')} : ${ret.error}`);
        this.offlineActivation = true;
        this.changeRef.markForCheck();
      } else {
        AlertService.error(this.messageService.get('activationError'), `${this.messageService.get('error')} : ${ret.error}`);
      }
      // this.dialogRef.close(false);
    })
  }

  tryOfflineActivation(key: string) {
    if (this.activateService.checkValidSMS(key, this.r, this.c)) {
      this.k = key;
      this.finisheActivation(true);
      Common.activationEvent.emit({action: 'ACTIVE', value: true});
      this.dialogRef.close(true);
    }
  }

  finisheActivation(activated = false) {
    const course = `activation_${this.chapter}`;
    const xthis: any = this;
    // xthis.serial = xthis.serial.toUpperCase().replace(/-/g, '');
    const serial = this.txtSerial.toUpperCase().replace(/-/g, '');
    return new Promise<any>((resolve, reject) => {
      this.localDBService.getInstance().then(inst=>{
        inst.safePut(course, function(doc) {
          doc.activated = true;
          doc.serial    = serial;
          doc.serial_id = xthis.s;
          doc.sms       = xthis.sms;
          doc.course    = xthis.c;
          doc.rand      = xthis.r;
          doc.key       = xthis.k;
          doc.offline   = xthis.offlineActivation;
          return doc;
        })
        .then((result: any) => {
          console.log(result);
          if (result.updated == true) {
            AlertService.alert(this.messageService.get('success'), this.messageService.get('activationSuccess'));
          }
        })
        .catch(result => {
          console.log(result);
        });
      });

    });
  }

}

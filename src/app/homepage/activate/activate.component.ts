import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material';
import { MessageService } from '../../services/message.service';
import { AddDialogComponent } from '../../components/bookmarks/service/add-dialog/add-dialog.component';
import { ActivateService } from './activate.service';
import { AlertService } from '../../services/alert/alert.service';
import { localDBService } from '../../services/localdb.service';
import { Common } from '../../services/common';
import { WebreqService } from 'src/app/services/webreq.service';
import { GoogleAnalyticsService } from 'src/app/services/google-analytics.service';

@Component({
  selector: 'app-activate',
  templateUrl: './activate.component.html',
  styleUrls: ['./activate.component.scss'],
  //changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivateComponent implements OnInit {
  public chapter: any;
  public name: string;
  public price: any;
  public description: string;
  //private server_url = 'https://dvd.guru.lk/index.php/';

  public validSerial: boolean;
  public offlineActivation: boolean;
  public sms: string;
  public txtSerial: string;
  // public serial:any;
  public r: any;
  public c: any;
  public s: any;
  public k: any = null;

  public modeInfo: string;
  public modeInfo_placeholder: string;
  public selectedMode: any;
  public inputtxt: string;
  public inputotp: string;
  public otpPanel: boolean;

  public onProcess: boolean;

  isMobile: boolean;

  constructor(
    public dialogRef: MatDialogRef<AddDialogComponent>,
    public messageService: MessageService,
    public activateService: ActivateService,
    public alertService: AlertService,
    public googleAnalyticsService: GoogleAnalyticsService,
    //private changeRef: ChangeDetectorRef,
    private webReq: WebreqService,
    private localDBService: localDBService,
  ) {
    if (Common.variables.isMobile) this.isMobile = true;
  }

  ngOnInit() {
  }

  tryWithOtherModeOfPayment(mode:string){
    this.modeInfo = undefined;
    this.modeInfo_placeholder = undefined;
    this.inputtxt = '';
    this.selectedMode = mode;
    this.otpPanel = false;
    switch (mode) {
      case 'serial':
        this.modeInfo = this.modeInfo_placeholder = this.messageService.get('activateSerial');

        break;
      case 'dialog':
        //this.inputtxt = '0776127374';   //tmp
        this.modeInfo_placeholder = this.modeInfo = this.messageService.get('enterDialogNumber');
        break;

      case 'mobitel':
        this.modeInfo_placeholder = this.modeInfo = this.messageService.get('enterDialogMobitel');
        break;
      case 'credit':
        this.alertService.alert('Opps!', 'Sorry. This method is not yet implemented.')
        break;
    }
  }

  activate(){
    if (this.onProcess) return;
    switch (this.selectedMode) {
      case 'serial':
        this.onProcess = true;
        this.webReq.serialActivation(Common.variables.product, this.inputtxt.toUpperCase().replace(/-/g, '')).then((ret:any)=>{
          if (ret.status === true){
              this.activateService.updateActivations().then(()=>{
              this.alertService.info('Success', 'Product Successfully Activated.');
              Common.activationEvent.emit({'action' : 'ACTIVE', "value": true});
              this.dialogRef.close(true);
            });
          } else {
            this.alertService.error('Error', ret.msg);
          }
        }).finally(()=>{
          this.onProcess = false;
        })

        break;
      case 'dialog':
        if (this.selectedMode == 'dialog' && !this.mobileValidator("dialog", this.inputtxt.toUpperCase())){
          this.alertService.error('Invalid number', 'Invalid dialog number inserted.');
          break;
        }
      case 'mobitel':
        if (this.selectedMode == 'mobitel' && !this.mobileValidator("mobitel", this.inputtxt.toUpperCase())){
          this.alertService.error('Invalid number', 'Invalid mobitel number inserted.');
          break;
        }
      case 'phone':
        this.onProcess = true;
        this.webReq.purchase(Common.variables.product, this.inputtxt.toUpperCase(), this.inputotp).then((ret:any)=>{
          if (ret.status === true){
            if (ret.data == 'OTP'){
              this.modeInfo = ret.msg;
              this.modeInfo_placeholder = this.modeInfo = this.messageService.get('enterOTP');
              this.otpPanel = true;
            } else if (ret.data.product) {  // Activation success
              this.activateService.updateActivations().then(()=>{
                this.alertService.info('Success', 'Product Successfully Activated.');
                Common.activationEvent.emit({'action' : 'ACTIVE', "value": true});

                /* Send analytics event  */
                this.googleAnalyticsService.eventEmitter("purchase", "purchase",ret.data.product.id, ret.data.product.name, ret.data.product.price);

                this.dialogRef.close(true);
              });
            }
          } else {
            this.alertService.error('Error', ret.msg);
          }
        }).finally(()=>{
          this.onProcess = false;
        })

        break;
      case 'credit':
        this.alertService.error('Opps!', 'Sorry. This method is not yet implemented.')
        break;
    }
  }

  mobileValidator(type, phone){
    const _validators = {"dialog": /^07(7|6)\d{7}$/gi, "mobitel": /^07(0|1)\d{7}$/gi};
    const reg = new RegExp(_validators[type]);
    return reg.test(phone) == true;
  }

  otpChangeNumber(){
    this.otpPanel = false;
    this.inputotp = '';
  }

  otpResend(){
    this.otpPanel = false;
    this.inputotp = '';
    this.activate();
  }

  formatSerial(ev) {
    if (this.selectedMode == 'serial'){
      const text = ev.target.value.toUpperCase().replace(/-/g, '');
      const t = text.match(/.{1,4}/g);
      const x = t.join('-', t);
      this.inputtxt = x;
    }
  }

  /* tryActivationSMS() {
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
        // this.alertService.error(this.messageService.get('activationError'), `Activation Not success.`);
        this.offlineActivation = true;
        //this.changeRef.markForCheck();
      }
    }).catch(ret => {
      if (ret.sms) {
        this.sms = ret.sms;
        this.c = ret.c;
        this.r = ret.r;
        this.s = ret.s;
        this.k = null;
        this.alertService.error(this.messageService.get('activationError'), `${this.messageService.get('error')} : ${ret.error}`);
        this.offlineActivation = true;
        //this.changeRef.markForCheck();
      } else {
        this.alertService.error(this.messageService.get('activationError'), `${this.messageService.get('error')} : ${ret.error}`);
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
            this.alertService.alert(this.messageService.get('success'), this.messageService.get('activationSuccess'));
          }
        })
        .catch(result => {
          console.log(result);
        });
      });

    });
  } */

}

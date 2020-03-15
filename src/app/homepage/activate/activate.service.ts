import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import * as forge from 'node-forge';
import { localDBService } from '../../services/localdb.service';
import { AlertService } from '../../services/alert/alert.service';
import { MessageService } from '../../services/message.service';
import { WebreqService } from 'src/app/services/webreq.service';
import { Common } from 'src/app/services/common';
import { isNumber } from 'util';

@Injectable()
export class ActivateService {
  server_url = 'https://dvd.guru.lk/index.php/activate/';

  replace: any = {'1' : 's', '0' : 't', '5' : 'k', '9' : 'x', 'c' : 'p'}
  replace2: any = {'i' : 'x', 'l' : 'w', 'o' : 't' , '0' : 'y', '1' : 'z'}

  pageLodingProgress = undefined;
  static isActive = undefined;

  static activationList = [];

  constructor(
    private localDBService: localDBService,
    public messageService: MessageService,
    private webReq: WebreqService,
    public http: HttpClient
  ) { 
  }
  
  isActivated(product) {
    return new Promise<any>((resolve, reject) => {
      let maxFreeDate = Common.get_app_setting('FREE_END');
      if (maxFreeDate !== false && Common.variables.time !== undefined && isNumber(Common.variables.time) && Common.variables.time <= maxFreeDate.value){
        resolve(true);
        return;
      }
      if (ActivateService.activationList != undefined && ActivateService.activationList[product] != undefined){
        const prod = ActivateService.activationList[product];
        if (prod.product == product && prod.status == 1)
          resolve(true);
        else 
          reject(false);
      } else {
        reject(false);
      }
    });
  }

  updateActivations(){
    return new Promise<any>((resolve, reject) => {
      this.webReq.get_purchases().then((ret:any)=>{
        ret.data.forEach(elem => {
          ActivateService.activationList[elem.product] = elem;
        });
        resolve(true);
      }).catch(err=>{
        reject(err);
      });
    });
  }

  /* Activate(serial: string) {
    return new Promise<any>((resolve, reject) => {
      let sms = '';
      const retObj: any = {};
      retObj.error = false;
      retObj.message = '';

      if (serial.length < 16) {
        retObj.error = true;
        retObj.message = this.messageService.get('invalidSerial');
      }

      let decode: any;
      let course: any;
      let serialId: any;
      try {
        decode    = this.Decrypt(serial);
        course    = parseInt(decode.substring(0, 2));
        serialId  = parseInt(decode.substring(2));
      } catch (error) {
        console.log(error);
        const ret: any = {}
        ret.error = this.messageService.get('invalidSerial');
        reject(ret);
        return;
      }

      this.getRandomIdForPendingActivations(course).then(rndId => {
        const ret: any = {}

        sms = this.genSMSCode(rndId, serialId);
        // console.log(sms);

        if (!sms) {
          this.alertService.closeProgress(this.pageLodingProgress);
          ret.error = this.messageService.get('invalidSerial');
          reject(ret);
          return;
        }

        ret.sms = sms;
        ActivateService.isActive = ret.activated = false;
        ret.r = rndId;
        ret.c = course;
        ret.s = serialId;

        const headers = new HttpHeaders();
        headers.append('Content-Type', 'application/json');
        headers.append('serial', serial);

        this.pageLodingProgress = this.alertService.showProgress();

        this.http.get(this.server_url + sms, {headers: headers})
        .subscribe((data: any) => {
            // {"status":1000,"code":"RA68Z"}
            console.log(data);
            if (data.status == 1000) {
              if (data.code !== undefined) {
                ret.k = data.code;
                ActivateService.isActive = ret.activated = this.checkValidSMS(data.code, rndId, course);
                this.alertService.closeProgress(this.pageLodingProgress);
                resolve(ret);
              } else {
                this.alertService.closeProgress(this.pageLodingProgress);
                resolve(ret);
              }
            } else {
                this.alertService.closeProgress(this.pageLodingProgress);
                ret.error = `${data.status}`;
                reject(ret);
            }
          }, (err) => {
            console.log(err);
            this.alertService.closeProgress(this.pageLodingProgress);
            ret.error = this.messageService.get('internet_error');
            reject(ret);
          }
        );
      });
    });
  } */

  /* Help functions */

  /* Decrypt(encryptedValue: string) {
    const key: any = 'MVB8CZD4AC4QC9SKL2UGAPCJ';
    const iv = '12345678';

    const serial = this.unwrap_serial(encryptedValue);

    const decipher = forge.cipher.createDecipher('3DES-CBC', forge.util.createBuffer(key, 'utf-8'));
    decipher.start({iv: iv});
    const bb = forge.util.createBuffer(forge.util.hexToBytes(serial), 'raw');
    decipher.update(bb);
    const result = decipher.finish();
    return decipher.output.data;
  }

  genSMSCode(rand: string, serial: string): any {
      while (serial.length < 5) {
          serial = '0' + serial;
      }

      if (rand) {
        const code = rand.toString() + serial.toString();
        const e0 = this.base_convert(code, 10, 29);
        const e = this.jumble2(e0);
        return e;
      } else {
        return false;
      }
  }

  getRandomIdForPendingActivations(course: string) {
    return new Promise<any>((resolve, reject) => {
      const r = this.generateRandomInteger(100, 999);

      this.localDBService.getInstance().then(inst=>{
        inst.get('randoms').then((res: any) => {
          if (res && res.value !== undefined && res.value[course] !== undefined && res.value[course] !== null) {
            resolve(res.value[course]);
          } else {
            const a: Array<any> = [];
            a[course] = r;
            const doc = {value: a};
            inst.put('randoms', doc);
            resolve(r);
          }
        }).catch(e => {
          const a: Array<any> = [];
          a[course] = r;
          const doc = {value: a};
          inst.put('randoms', doc);
          resolve(r);
        });
      });

    });
  }

  checkValidSMS(sms: string, code: number, courseid: number): boolean {
      const d: number = Math.pow(code, 3) - 7 * Math.pow(code, 2) + Math.pow(code + courseid, 2);
      const x: string = this.jumble2(this.base_convert(d, 10, 29));
      return sms.toUpperCase() == x.toUpperCase();
  }

  isActivated(chapter) {
    return new Promise<any>((resolve, reject) => {
      if (ActivateService.isActive !== undefined){
        resolve(ActivateService.isActive);
      } else {
        const param = `activation_${chapter}`;
        this.localDBService.getInstance().then(inst=>{
          inst.get(param).then((res: any) => {
            if (res && res.activated === true) {
              ActivateService.isActive = this.checkValidSMS(res.key, res.rand, res.course);
              resolve(ActivateService.isActive);
            }
          }).catch(e => {
          resolve(false);
        })
      })
    }
  });
  }
  unwrap_serial(string: string) {
    string = string.toLowerCase();
    for (const k in this.replace) {
      string = string.replace(new RegExp(this.replace[k], 'gi'), k);
    }
    return string;
  }

  jumble2(str: string) {
    str = str.toLowerCase();
    for (const key in this.replace2) {
      str = str.replace(new RegExp(key, 'gi'), this.replace2[key]);
    };
    return str;
  }

  base_convert(val: any, frombase, tobase) {
    return parseInt(val + '', frombase | 0).toString(tobase | 0);
  }

  generateRandomInteger(min, max) {
    return Math.floor(min + Math.random() * (max + 1 - min))
  } */

}

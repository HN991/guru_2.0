import { Injectable } from '@angular/core';
import { Http, Response} from '@angular/http';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import * as forge from 'node-forge';
import { localDB } from '../../services/localdb.service';
import { AlertService } from '../../services/alert/alert.service';
import { MessageService } from '../../services/message.service';

@Injectable()
export class ActivateService {
  server_url = "https://dvd.guru.lk/index.php/activate/";

  constructor(
    private localDB:localDB, 
    public messageService: MessageService,
    public http: HttpClient
    ) { }

  Activate(serial:string){
    return new Promise<any>((resolve, reject) => {
      let sms="";
      let retObj:any = {};
      retObj.error = false;
      retObj.message = "";

      if (serial.length < 16)
      {
        retObj.error = true;    
        retObj.message = this.messageService.get('invalidSerial');
      }

      let decode:any;
      let course:any;
      let serialId:any;
      try {
        decode    = this.Decrypt(serial);
        course    = parseInt(decode.substring(0, 2));
        serialId  = parseInt(decode.substring(2));
      } catch (error) {
        console.log(error);        
        let ret:any = {}
        ret.error = this.messageService.get('invalidSerial');
        reject(ret);
        return;
      }

      this.getRandomIdForPendingActivations(course).then(rndId=>{
        let ret:any = {}

        sms = this.genSMSCode(rndId, serialId);
        //console.log(sms);

        if (!sms){
          AlertService.closeProgress();
          ret.error = this.messageService.get('invalidSerial');
          reject(ret);
          return;
        }

        ret.sms = sms;
        ret.activated = false;
        ret.r = rndId;
        ret.c = course;
        ret.s = serialId;

        let headers = new HttpHeaders();
        headers.append('Content-Type','application/json');
        headers.append('serial', serial);

        AlertService.showProgress();

        this.http.get(this.server_url + sms, {headers: headers})
        .subscribe((data:any) => {
            //{"status":1000,"code":"RA68Z"}
            console.log(data);
            if (data.status == 1000){
              if (data.code !== undefined){
                ret.k = data.code;
                ret.activated = this.checkValidSMS(data.code, rndId, course);
                AlertService.closeProgress();
                resolve(ret);
              } else {
                AlertService.closeProgress();
                resolve(ret);
              }
            } else {
                AlertService.closeProgress();
                ret.error = `${data.status}`;
                reject(ret);
            }
          }, (err) => {
            console.log(err);
            AlertService.closeProgress();
            ret.error = this.messageService.get('internet_error');
            reject(ret);
          }
        );
      });
    });
  }

  /* Help functions */

  Decrypt(encryptedValue:string)
  {
    var key:any = 'MVB8CZD4AC4QC9SKL2UGAPCJ';
    var iv = '12345678';

    var serial = this.unwrap_serial(encryptedValue);

    var decipher = forge.cipher.createDecipher('3DES-CBC', forge.util.createBuffer(key, 'utf-8'));
    decipher.start({iv: iv});
    let bb = forge.util.createBuffer(forge.util.hexToBytes(serial), 'raw');
    decipher.update(bb);
    var result = decipher.finish(); 
    return decipher.output.data;
  }

  genSMSCode(rand:string, serial:string):any
  {
      while (serial.length < 5)
      {
          serial = "0" + serial;
      }

      if (rand){
        let code = rand.toString() + serial.toString();
        let e0 = this.base_convert(code, 10, 29);
        let e = this.jumble2(e0);
        return e;
      } else 
        return false;
  }

  getRandomIdForPendingActivations(course:string)
  {
    return new Promise<any>((resolve, reject) => {
      let r = this.generateRandomInteger(100, 999);

      this.localDB.get('randoms').then((res:any)=>{
        if (res && res.value !== undefined && res.value[course] !== null){
          resolve(res.value[course]);
        } else {
          let a:Array<any> = [];
          a[course] = r;
          let doc = {value: a};
          this.localDB.put('randoms', doc);
          resolve(r);
        }
      }).catch(e=>{
        let a:Array<any> = [];
        a[course] = r;
        let doc = {value: a};
        this.localDB.put('randoms', doc);
        resolve(r);
      });
    });
  }

  checkValidSMS(sms:string, code:number, courseid:number):boolean
  {
      let d:number = Math.pow(code, 3) - 7 * Math.pow(code, 2) + Math.pow(code + courseid, 2);
      let x:string = this.jumble2(this.base_convert(d, 10, 29));
      return sms.toUpperCase() == x.toUpperCase();
  }

  isActivated(chapter){
    return new Promise<any>((resolve, reject) => {
      let param = `activation_${chapter}`;
      this.localDB.get(param).then((res:any)=>{
        if (res && res.activated === true){
          resolve(this.checkValidSMS(res.key, res.rand, res.course));
        }          
      }).catch(e=>{
        resolve(false);
      })
    })
  }
  
  replace:any = {"1" : "s", "0" : "t", "5" : "k", "9" : "x", "c" : "p"}
  replace2:any = {"i" : "x", "l" : "w", "o" : "t" ,"0" : "y", "1" : "z"}
  unwrap_serial(string:string)
  {
    string = string.toLowerCase();
    for(let k in this.replace){
      string = string.replace(new RegExp(this.replace[k],'gi'), k);
    }
    return string;
  }
  
  jumble2(str:string)
  {
    str = str.toLowerCase();
    for(let key in this.replace2) {
      str = str.replace(new RegExp(key,'gi'), this.replace2[key]);
    };
    return str;
  }

  base_convert(val:any, frombase, tobase) {
    return parseInt(val + '', frombase | 0).toString(tobase | 0);
  }

  generateRandomInteger(min, max) {
    return Math.floor(min + Math.random()*(max+1 - min))
  }
  
}

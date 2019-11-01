import { PouchDBService } from './pouchdbservice.service';
import { AppDefaultsService } from './app-defaults.service';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Common } from './common';


export class localDB extends PouchDBService {
  data: any = false;
  private static instance: localDB;
  private static _http: HttpClient;

  constructor(public http: HttpClient) {
    super(http);
    //localDB._http = http;
    this.databaseName = Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject;
    this.dbReadOnly = false;
    this.init();
  }

  /* private static callOnce: Boolean = false;
  // tslint:disable-next-line:member-ordering
  public static getInstance() {
    return new Promise((resolve, reject) => {
      if (localDB.instance === undefined && this.callOnce == false) {
        localDB.instance = new localDB(localDB._http);
        localDB.instance.get('settings').then((response: any) => {
          AppDefaultsService.RemoteSettings = response;
          AppDefaultsService.knowledge_colors = response.knowledge_colors;
        }).catch(r => {
          // console.log('data load failed');
        });

        resolve(localDB.instance);
        this.callOnce = true;
      } else if (localDB.instance == undefined && this.callOnce) {
        setTimeout(() => {
          this.getInstance().then(inst => {
            resolve(inst);
          });
        }, 100);
      } else {
        resolve(localDB.instance);
      }
    });
  } */

  //public getData() {
    /* return new Promise < any > ((resolve, reject) => {
      this.database.get("chapters").then((result) => {
        resolve(result);
      }, error => {
        reject(false);
      });
    }); */
  //}

}


@Injectable()
export class localDBService {
  private instance;
  private callOnce: Boolean = false;

  constructor(public http: HttpClient) {
  }

  public getInstance():Promise<localDB> {
    return new Promise((resolve, reject) => {
        if (this.instance === undefined && this.callOnce == false) {
            this.instance = new localDB(this.http);
            this.instance.init().then(()=>{
              this.callOnce = true;
              this.instance.get('settings').then((response: any) => {
                AppDefaultsService.RemoteSettings = response;
                AppDefaultsService.knowledge_colors = response.knowledge_colors;
                resolve(this.instance);
              }).catch(()=>{
                resolve(this.instance);
              });
            })
        } else {
            resolve(this.instance);
        }
    });
  }
}
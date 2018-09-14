import { NgZone, Injectable, EventEmitter } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import 'rxjs/add/operator/toPromise'

import { AppDefaultsService } from './app-defaults.service';
import { Common } from './common';
import { environment } from '../../environments/environment';

export class localDB extends PouchDBService {
  data: any = false;
  private static instance: localDB;

  constructor() {
    super();
    this.databaseName = environment.grade + "_" + environment.lang + "_"+environment.subject+"_local_system";
    this.dbReadOnly = false;
    this.init();
  }

  private static callOnce: Boolean = false;
  // tslint:disable-next-line:member-ordering
  public static getInstance() {
    return new Promise((resolve, reject) => {
      if (localDB.instance === undefined && this.callOnce == false) {
        localDB.instance = new localDB();
        localDB.instance.get('settings').then((response:any) => {
          AppDefaultsService.RemoteSettings = response;
          AppDefaultsService.knowledge_colors = response.knowledge_colors;
        }).catch(r=>{
          //console.log('data load failed');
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
  }

  public getData() {
    /* return new Promise < any > ((resolve, reject) => {
      this.database.get("chapters").then((result) => {
        resolve(result);
      }, error => {
        reject(false);
      });
    }); */
  }
   
}
import { Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';

import * as PouchDB from 'pouchdb';
import * as PouchFind from 'pouchdb-find';
const Pouch: PouchDB.Static = (PouchDB as any).default;
const find: PouchDB.Plugin = (PouchFind as any).default;
Pouch.plugin(find);


import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Common } from './common';


@Injectable()
export class InteractiveDBService extends PouchDBService {
  // private databaseName: any;
  // private database: any;
  // private listener: EventEmitter<any> = new EventEmitter();

  public constructor(public http: HttpClient) {
    super(http);
    if (!this.isInstantiated) {
      this._reinit();
    }
  }

  private _reinit(){
    if (Common.variables.selected_grade == undefined || Common.variables.selected_subject == undefined){
      setTimeout(() => {
        this._reinit();
      }, 500);
      return;
    }
    this.databaseName = Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject + '_interactive';
    this.local = 'assets/db/' + Common.variables.selected_grade + "/" + this.databaseName;
    this.dbReadOnly = true;
    this.init();
    this.createIndex();
    this.isInstantiated = true;
  }

  private createIndex() {
    this.database.createIndex({
        index: {
            fields: ['chapter', 'unit', 'lesson', 'qtype']
        }
    }).then(function (result) {
    // yo, a result
    }).catch(function (err) {
    // ouch, an error
    });
  }

  public find(_chapter, _unit, _lesson, _slide) {
    return new Promise((resolve, reject) => {
        /* this.database.allDocs({include_docs: true, limit: 200 }).then(r=>{
                console.log(r);
            }) */

            this.database.find({
                selector: {
                    'chapter': Number(_chapter),
                    'unit': Number(_unit),
                    'lesson': Number(_lesson),
                    'slide': Number(_slide),
                }
            }).then(function (result) {
                resolve(result);
            // yo, a result
            }).catch(function (err) {
            // ouch, an error
                reject(err);
            });
    });
  }

  public reset(){
    this.isInstantiated = false;
    this._reinit();
  }
}

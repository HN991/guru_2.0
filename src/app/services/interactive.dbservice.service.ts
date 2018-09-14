import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';

import * as PouchDB from 'pouchdb';
import * as PouchFind from 'pouchdb-find';
const Pouch: PouchDB.Static = (PouchDB as any).default;
const find: PouchDB.Plugin = (PouchFind as any).default;
Pouch.plugin(find);

import 'rxjs/add/operator/toPromise'
import { environment } from '../../environments/environment';


@Injectable()
export class InteractiveDBService extends PouchDBService {
  //private databaseName: any;
  //private database: any;
  //private listener: EventEmitter<any> = new EventEmitter();

  public constructor() {
    super();
    this.databaseName = environment.grade + "_" + environment.lang + "_"+environment.subject+"_interactive";
    this.local = 'assets/db/' + this.databaseName;
    this.dbReadOnly = true;
    this.init();
  }


  private createIndex(){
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

  public find(_chapter, _unit, _lesson, _slide){
    return new Promise((resolve, reject) => {
        /* this.database.allDocs({include_docs: true, limit: 200 }).then(r=>{
                console.log(r);
            }) */

            this.database.find({
                selector: {
                    "chapter": Number(_chapter),
                    "unit": Number(_unit),
                    "lesson": Number(_lesson),
                    "slide": Number(_slide),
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

}

import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';
import * as PouchFind from 'pouchdb-find';
PouchDB.plugin(PouchFind);
import 'rxjs/add/operator/toPromise'


@Injectable()
export class InteractiveDBService extends PouchDBService {
  private static _instant: InteractiveDBService;
  //private databaseName: any;
  //private database: any;
  //private listener: EventEmitter<any> = new EventEmitter();

  public constructor() {
    super();
    this.databaseName = "stb_science_int";
    this.init();
  }

  public static getInstant(){
    return new Promise((resolve, reject) => {
        if (this._instant == undefined){
            this._instant = new InteractiveDBService();
        }
        resolve(this._instant);
    })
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

  public static find(_chapter, _unit, _lesson, _slide){
    return new Promise((resolve, reject) => {
        this.getInstant().then((inst:InteractiveDBService)=>{
            inst.database.allDocs({include_docs: true, limit: 200 }).then(r=>{
                console.log(r);
            })

            inst.database.find({
                selector: {
                    chapter: Number(_chapter),
                    unit: Number(_unit),
                    lesson: Number(_lesson),
                    slide: Number(_slide),
                    type: 'question',
                }
            }).then(function (result) {
                resolve(result);
            // yo, a result
            }).catch(function (err) {
            // ouch, an error
                resolve(err);
            });
        });
    });
  }

}

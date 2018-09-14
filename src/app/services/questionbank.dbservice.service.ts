import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';

import * as PouchDB from 'pouchdb';
import * as PouchFind from 'pouchdb-find';
const Pouch: PouchDB.Static = (PouchDB as any).default;
const find: PouchDB.Plugin = (PouchFind as any).default;
Pouch.plugin(find);

import 'rxjs/add/operator/toPromise'
import { environment } from '../../environments/environment'

@Injectable()
export class QuestionBankDBService extends PouchDBService {
  public constructor(private zone: NgZone) {
    super();
    if (!this.isInstantiated) {
        this.databaseName = environment.grade + "_" + environment.lang + "_"+environment.subject+"_adaptive";
        this.dbReadOnly = true;
        this.local = 'assets/db/' + this.databaseName;
        this.init();
        this.createIndex();
        this.isInstantiated = true;
    }
  } 

  public createIndex(){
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
        this.database.find({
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
  }
  
}

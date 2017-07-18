import { NgZone, Injectable, EventEmitter } from '@angular/core';
import * as PouchDB from 'pouchdb';
import * as PouchFind from 'pouchdb-find';
PouchDB.plugin(PouchFind);

@Injectable()
export class QuestionBankDBService {
  private isInstantiated: boolean;
  private databaseName: any;
  private database: any;
  private listener: EventEmitter<any> = new EventEmitter();

  public constructor(private zone: NgZone) {
    if (!this.isInstantiated) {
        this.databaseName = 'stb_science_questionbank';
        this.database = new PouchDB(this.databaseName);
        this.createIndex();
        this.isInstantiated = true;
    }
    this.init();
  }

  public fetch() {
    return this.database.allDocs({include_docs: true});
  }

  public get(id: string) {
    return this.database.get(id);
  }

  public put(id: string, document: any) {
    document._id = id;
    return this.get(id).then(result => {
        document._rev = result._rev;
        return this.database.put(document);
    }, error => {
        if (error.status == '404') {
            return this.database.put(document);
        } else {
            return new Promise((resolve, reject) => {
                reject(error);
            });
        }
    });
  }

  public sync(remote: string) {
    const remoteDatabase = new PouchDB(remote);
    this.database.sync(remoteDatabase, {
        live: true
    }).on('change', change => {
        this.listener.emit(change);
    });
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

  public getChangeListener() {
    return this.listener;
  }

  public init(){
      this.sync('http://52.187.174.120:5984/' + this.databaseName);
      this.getChangeListener().subscribe(data => {
        for (let i = 0; i < data.change.docs.length; i++) {
            this.zone.run(() => {
                //this.people.push(data.change.docs[i]);
            });
        }
    });
  }

}

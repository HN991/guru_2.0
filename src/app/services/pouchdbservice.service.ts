import { NgZone, Injectable, EventEmitter } from '@angular/core';
import * as PouchDB from 'pouchdb';

@Injectable()
export class PouchDBService {
  private isInstantiated: boolean;
  private databaseName: any;
  private database;
  private listener: EventEmitter<any> = new EventEmitter();
  private userid= 1;

  public constructor(private zone: NgZone) {
    if (!this.isInstantiated) {
        this.databaseName = 'smartbook_' + this.userid;
        this.database = new PouchDB(this.databaseName);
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
    document.user = '1';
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

import { NgZone, Injectable ,EventEmitter} from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';
import * as PouchFind from 'pouchdb-find';
PouchDB.plugin(PouchFind);
import 'rxjs/add/operator/toPromise'


@Injectable()
export class StudenttextbookDBService extends PouchDBService {
  //private isInstantiated: boolean;
  //private databaseName: any;
  //private database: any;
  //private listener: EventEmitter<any> = new EventEmitter();
public studentTextBook$ : EventEmitter<any>=new EventEmitter();
  public constructor(private zone: NgZone) {
    /*
    if (!this.isInstantiated) {
        this.databaseName = 'stb_science_interactive';
        this.database = new PouchDB(this.databaseName);
        this.isInstantiated = true;
    }
    this.init(); 
    */

    super();
    if (!this.isInstantiated) {
        this.databaseName = "stb_science_studenttextbook";
        this.init();
       // this.createIndex();
    }
  }

  private createIndex(){
    this.database.createIndex({
        index: {
            fields: ['chapter','units','lesson','data']
        }
    }).then(function (result) {
    // yo, a result
    }).catch(function (err) {
    // ouch, an error
    });
  }

  public find(id){
    return new Promise((resolve, reject) => {
        this.database.find({
            selector: {_id: id}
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

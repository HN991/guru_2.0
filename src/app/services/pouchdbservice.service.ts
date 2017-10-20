import { NgZone, Injectable, EventEmitter } from '@angular/core';
import { AppDefaultsService } from './app-defaults.service';
import * as PouchDB from 'pouchdb';
import * as upsert from 'pouchdb-upsert'

import 'rxjs/add/operator/toPromise'

@Injectable()
export class PouchDBService {
    private _databaseName:string;
    protected isInstantiated: boolean;
    protected database:PouchDB.Database<{}>;
    protected serverURL = 'http://52.187.174.120:5984/';
    public listener: EventEmitter<any> = new EventEmitter();
    public static _offline:boolean = false;

    static dbCount = 0;
    static dbOpened = {};

    public static isOffline(){
        return new Promise((resolve, reject) => {
            if (this._offline == undefined){
                AppDefaultsService.getSettings().then( (val:any) => {
                    PouchDBService._offline = (val && val.offline == true);
                    resolve(PouchDBService._offline);
                }).catch(r=>resolve(false));          
            } else {
                resolve(this._offline);
            }
        });
    }

    //public constructor(private _zone: NgZone) {}
    public constructor() {
        PouchDB.plugin(upsert);
    }

    public set databaseName(value:string){
        this._databaseName = value;
    }

    public get databaseName():string{
        return this._databaseName;
    }

    public init(){
        if(PouchDBService.dbOpened[this.databaseName]){
            this.database = PouchDBService.dbOpened[this.databaseName];
        }else{
            this.database = new PouchDB(this.databaseName);
            PouchDBService.dbOpened[this.databaseName] = this.database;
            PouchDBService.isOffline().then(r=>{
                if (r == false){
                    console.info("Sync : " + this.databaseName);
                    this.sync(this.serverURL + this.databaseName);

                    this.getChangeListener().subscribe(data => {
                        for (let i = 0; i < data.change.docs.length; i++) {
                            console.log("reflect changers for ---> "+this.databaseName);
                            /* this._zone.run(() => {
                                //this.people.push(data.change.docs[i]);
                            }); */
                        }
                    });
                }
            });
        }
    }

    public fetch() {
        return this.database.allDocs({include_docs: true});
    }

    public get(id: string) {
        return new Promise((resolve, reject) => {
            let r = this.database.get(id).then(ret => {
                resolve(ret);
            }).catch(ret=>{
                reject(ret);
            });
        })
    }

    private docDeltaFunction(doc) {
        doc.counter = doc.counter || 0;
        doc.counter++;
        return doc;
    }

    public safePut(docid, diffFunc){
        return new Promise((resolve, reject) => {
            this.database.upsert(docid, diffFunc)
                .then((result)=>{
                    resolve(result);
                })
                .catch((error)=>{
                    reject(error);
                });
        });
    }

    public put(id: string, doc: any, skipFetch = false) {
        if(!doc._id){doc._id = id;}
            return new Promise((resolve, reject) => {
            this.get(id)
            .then((result:any) => {
                doc._rev = result._rev;
                this.database.put(doc)
                .then((result)=>{
                    resolve(result);
                })
                .catch((error)=>{
                    reject(error);
                });
            }).catch(error => {
                if (error.status == '404') {
                    this.database.put(doc)
                    .then((result)=>{
                        resolve(result);
                    })
                    .catch((error)=>{
                        reject(error);
                    });
                } else {
                    reject(error);
                }
            });
        });
    }

    /* public find(selector){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: selector
            }).then(function (result) {
                resolve(result);
            }).catch(function (err) {
                resolve(err);
            });
        });
    } */

   

    public sync(remote: string) {
        PouchDBService.dbCount++;
        console.info("DB Opened : " + PouchDBService.dbCount);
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
    
    public remove(doc){
        return this.database.remove(doc);
    }

    public close(){
        delete PouchDBService.dbOpened[this.databaseName];
        return this.database.close();
    }

}

import { NgZone, Injectable, EventEmitter } from '@angular/core';
import { AppDefaultsService } from './app-defaults.service';
import * as PouchDB from 'pouchdb';
import * as upsert from 'pouchdb-upsert';
import PouchDBLoad from 'pouchdb-load';
import 'rxjs/add/operator/toPromise';

@Injectable()
export class PouchDBService {
    public static _offline = false;
    static dbCount = 0;
    static dbOpened = {};
    private _databaseName: string;
    private _options = {};
    private _local = '';
    protected isInstantiated: boolean;
    protected database: any;
    protected serverURL = 'http://52.187.174.120:5984/';
    public listener: EventEmitter<any> = new EventEmitter();
    private __readonly = true;
    private _localonly = false;

    public static isOffline(){
        return new Promise((resolve, reject) => {
            if (this._offline == undefined){
                PouchDBService._offline = (AppDefaultsService.LocalSettings.offline === true);
                resolve(PouchDBService._offline);
            } else {
                resolve(this._offline);
            }
        });
    }

    //public constructor(private _zone: NgZone) {}
    public constructor() {
        PouchDB.plugin(upsert);
        PouchDB.plugin(PouchDBLoad);
    }
    
    public set databaseName(value:string){
        this._databaseName = value;
    }

    public get databaseName():string{
        return this._databaseName;
    }

    public set local(value:string){
        this._local = value;
    }

    public get local():string{
        return this._local;
    }

    public set databaseOptions(value:any){
        this._options = value;
    }

    public get databaseOptions():any{
        return this._options;
    }
    public set dbReadOnly(value: boolean){
        this.__readonly = value;
    }

    public get dbReadOnly():boolean{
        return this.__readonly;
    }

    public set dbLocalOnly(value: boolean){
        this._localonly = value;
    }

    public get dbLocalOnly():boolean{
        return this._localonly;
    }

    public init() {
        //console.log('initializing : ' + this.databaseName);
        return new Promise((resolve, reject) => {
            if (PouchDBService.dbOpened[this.databaseName]){
                this.database = PouchDBService.dbOpened[this.databaseName];
                resolve(true);
            }else if(this.local !== ''){
                this.database = new PouchDB(this.databaseName);
                this.database.load(this.local, {
                    proxy: this.serverURL + this.databaseName,
                }).then(response => {
                    // done loading! handoff to regular replication
                    //console.log('Load local success: ' + this.databaseName, response);
                    this.database.replicate.from(this.serverURL + this.databaseName, {});
                    resolve(true);
                }).catch(error => {
                    console.log('Load local fail: ' + this.databaseName, error);
                    this.database.load(this.local).then(resp => {
                        resolve(true);
                    }).catch(err => {
                        reject(false);
                    });
                });
            }else{
                this.database = new PouchDB(this.databaseName);
                PouchDBService.dbOpened[this.databaseName] = this.database;
                if(this.dbLocalOnly === false){
                    PouchDBService.isOffline().then(r => {
                        if (r == false){
                            this.sync(this.serverURL + this.databaseName);
                            this.getChangeListener().subscribe(data => {
                                for (let i = 0; i < data.change.docs.length; i++) {
                                    //console.log('reflect changers for ---> ' + this.databaseName);
                                }
                            });
                        }
                        resolve(true);
                    });
                }
            }
        });
    }

    private _sync(){
        
    }

    public fetch() {
        return this.database.allDocs({include_docs: true});
    }

    public get(id: string) {
        return new Promise((resolve, reject) => {
            this.database.get(id).then(ret => {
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
        //console.log('DB Opened : ' + PouchDBService.dbCount);
        const remoteDatabase = new PouchDB(remote, this.databaseOptions);
        if(this.__readonly){
            console.info('Replicate : ' + this.databaseName);
            this.database.replicate.from(remoteDatabase, {live: false})
            .then(response => {
                //console.log(response);
            })
            .catch(error => {
                //console.log(error);
            })
        }else{
            console.info('Sync : ' + this.databaseName);
            this.database.sync(remoteDatabase, {
                live: true
            }).on('change', change => {
                this.listener.emit(change);
            });
        }
    }

    public guestUserSync(){
        const userdbguest = PouchDB.replicate('userdb-guest', this.serverURL + this.databaseName, {
            live: true
           }).on('complete',function(info){
               //console.log('Userdb replication finish',info);
               return info;
            })
            .on('error',function(err){
               //console.log('Userdb replication error',err);
               return err;
            });
   }

    public getChangeListener() {
        return this.listener;
    }
    
    public remove(doc){
        return this.database.remove(doc);
    }

    public getDatabase(){
        return this.database;
    }

    public close(){
        delete PouchDBService.dbOpened[this.databaseName];
        return this.database.close();
    }

}

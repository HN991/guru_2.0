import { NgZone, Injectable, EventEmitter } from '@angular/core';
import { AppDefaultsService } from './app-defaults.service';
import { HttpClient } from '@angular/common/http';

import * as PouchDB from 'pouchdb';
import * as upsert from 'pouchdb-upsert';
import * as PouchDBLoad from 'pouchdb-load';
const Pouch: PouchDB.Static = (PouchDB as any).default;

import { environment } from '../../environments/environment';
import { Common } from './common';

@Injectable()
export class PouchDBService {
    public static _offline = false;
    public static dbCount = 0;
    public static dbOpened = {};
    private _databaseName: string;
    private _options = {};
    private _local = '';
    private _json = '';
    protected isInstantiated: boolean;
    protected database: any;
    public listener: EventEmitter<any> = new EventEmitter();
    private __readonly = true;
    private _localonly = false;
    public loaded: boolean = false;
    private _init_call: any;

    public static isOffline() {
        return new Promise((resolve, reject) => {
            if (this._offline == undefined) {
                PouchDBService._offline = (AppDefaultsService.LocalSettings.offline === true);
                resolve(PouchDBService._offline);
            } else {
                resolve(this._offline);
            }
        });
    }
    public constructor(public http: HttpClient) {
        Pouch.plugin(upsert);
        Pouch.plugin(PouchDBLoad);
    }

    public set databaseName(value: string) {
        this._databaseName = value;
    }
    public get databaseName(): string {
        return this._databaseName;
    }

    public set local(value: string) {
        this._local = value;
    }
    public get local(): string {
        return this._local;
    }

    public set json(value: string) {
        this._json = value;
    }
    public get json(): string {
        return this._json;
    }

    public set databaseOptions(value: any) {
        this._options = value;
    }
    public get databaseOptions(): any {
        return this._options;
    }

    public set dbReadOnly(value: boolean) {
        this.__readonly = value;
    }
    public get dbReadOnly(): boolean {
        return this.__readonly;
    }

    public set dbLocalOnly(value: boolean) {
        this._localonly = value;
    }
    public get dbLocalOnly(): boolean {
        return this._localonly;
    }

    public _init_from_dumpfile() {
        return new Promise((resolve, reject) => {
            if (this.local != ''){
                console.log(`loading from local file [${this.local}]`);
                this.database.load(this.local).then(response => {
                    resolve(true);
                }).catch(error => {
                    console.log(error);
                    reject(error);
                });
            } else {
                reject(`No local db file [${this.databaseName}]`);                    
            }
        });
    }

    public _init_from_jsonfile() {
        return new Promise((resolve, reject) => {
            if (this.json != ''){
                console.log(`loading from json file [${this.json}]`);
                this.http.get(this.json)
                .timeout(10)
                .toPromise().then((result: any) => {
                    this.database.load("{}").then(response => {
                        this.database.put(result).then(r=>{
                            resolve(true);
                        }).catch((error) => {
                            console.log(error);
                            reject(error);
                        });
                    }).catch((error) => {
                        console.log(error);
                        reject(error);
                    });
                }).catch((error) => {
                    console.log(error);
                    reject(error);
                });
            } else {
                console.log(`No json file [${this.databaseName}]`);
                reject(false);                    
            }
        });
    }

    public _try_local_init() {
        return new Promise((resolve, reject) => {
            this._init_from_dumpfile().then(response => {
                resolve(true);
            }).catch(error => {
                // loading from json file
                if (this.json != ''){
                    this._init_from_jsonfile().then(response => {
                        resolve(true);
                    }).catch(error => {
                        console.log(error);
                        reject(error);
                    });
                } else {
                    reject(error);
                }
            });
        });
    }


    public _init() {
        return new Promise((resolve, reject) => {

            // Allready loaded
            if (PouchDBService.dbOpened.hasOwnProperty(this.databaseName)) {
                this.database = PouchDBService.dbOpened[this.databaseName];
                resolve(true);

            // load and sync with online db, if error load local
            /* } else if (this.local === undefined || this.local === '') {
                this.database = new Pouch(this.databaseName);
                this.database.load(this.local).then(() => {
                    PouchDBService.dbOpened[this.databaseName] = this.database;
                    resolve(true);
                }).catch(() => {
                    this._try_local_init().then(response => {
                        resolve(true);
                    }).catch(error => {
                        reject(error);
                    });
                });
                 */

            // if local file mentioned
            } else { // if (this.local !== '') {
                this.database = new Pouch(this.databaseName, {
                    auto_compaction: true,
                    revs_limit: 1,
                });
                this._try_local_init().then(response => {
                    resolve(true);
                }).catch(error => {
                    reject(error);
                });
            }

        });
    }

    public init() {
        if (this._init_call) return this._init_call;

        this._init_call = new Promise((resolve, reject) => {
            this._init().then(()=>{
                this.sync(Common.variables.dbUrl + this.databaseName);
                this.loaded = true;
                resolve(true);
            }).catch((error)=>{
                this.sync(Common.variables.dbUrl + this.databaseName).then(()=>{
                    this.loaded = true;
                    resolve(true);
                }).catch(()=>{
                    console.log(`Error loading [${this.databaseName}]`);
                    console.log(error);
                    reject(error);
                });
            })
        });

        return this._init_call;
    }


    public fetch() {
        return this.database.allDocs({include_docs: true});
    }

    public get(id: string) {
        return new Promise((resolve, reject) => {
            this.database.get(id).then(ret => {
                resolve(ret);
            }).catch(ret => {
                console.log(id);
                console.log(ret);
                reject(ret);
            });
        })
    }

    private docDeltaFunction(doc) {
        doc.counter = doc.counter || 0;
        doc.counter++;
        return doc;
    }

    public safePut(docid, diffFunc) {
        return new Promise((resolve, reject) => {
            this.database.upsert(docid, diffFunc)
                .then((result) => {
                    resolve(result);
                })
                .catch((error) => {
                    reject(error);
                });
        });
    }

    public put(id: string, doc: any, skipFetch = false) {
        if (!doc._id) {doc._id = id; }
            return new Promise((resolve, reject) => {
            this.get(id)
            .then((result: any) => {
                doc._rev = result._rev;
                this.database.put(doc)
                .then((result) => {
                    resolve(result);
                })
                .catch((error) => {
                    reject(error);
                });
            }).catch(error => {
                if (error.status == '404') {
                    this.database.put(doc)
                    .then((result) => {
                        resolve(result);
                    })
                    .catch((error) => {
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
        // console.log('DB Opened : ' + PouchDBService.dbCount);
        const remoteDatabase = new Pouch(remote, this.databaseOptions);
        return new Promise((resolve, reject) => {
            if (this.__readonly) {
                console.info('Replicate : ' + this.databaseName);
                this.database.replicate.from(remoteDatabase, {live: false})
                .then(response => {
                    // console.log(response);
                    resolve(response);
                })
                .catch(error => {
                    // console.log(error);
                    reject(error);
                })
            } else {
                console.info('Sync : ' + this.databaseName);
                this.database.sync(remoteDatabase, {
                    live: true
                }).on('change', change => {
                    this.listener.emit(change);
                }).on('complete', function () {
                    // yay, we're done!
                    resolve('sync started');
                }).on('error', function (err) {
                    reject(err);
                    // boo, something went wrong!
                });
            }
        });
    }

    public guestUserSync() {
        const userdbguest = Pouch.replicate('userdb-guest', Common.variables.dbUrl + this.databaseName, {
            live: true
           }).on('complete', function(info) {
               // console.log('Userdb replication finish',info);
               return info;
            })
            .on('error', function(err) {
               // console.log('Userdb replication error',err);
               return err;
            });
   }

    public getChangeListener() {
        return this.listener;
    }

    public remove(doc) {
        return this.database.remove(doc);
    }

    public getDatabase() {
        return this.database;
    }

    public close() {
        delete PouchDBService.dbOpened[this.databaseName];
        return this.database.close();
    }

}

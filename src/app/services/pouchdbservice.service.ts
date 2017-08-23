import { NgZone, Injectable, EventEmitter } from '@angular/core';
import * as PouchDB from 'pouchdb';

@Injectable()
export class PouchDBService {
    private _databaseName:string;
    protected isInstantiated: boolean;
    protected database:PouchDB.Database<{}>;
    protected serverURL = 'http://52.187.174.120:5984/';
    public listener: EventEmitter<any> = new EventEmitter();

    //public constructor(private _zone: NgZone) {}
    public constructor() {}

    public set databaseName(value:string){
        this._databaseName = value;
    }

    public get databaseName():string{
        return this._databaseName;
    }

    public init(){
        //if (!this.isInstantiated) {
            this.database = new PouchDB(this.databaseName);
            //this.isInstantiated = true;
        //}
        this.sync(this.serverURL + this.databaseName);
            this.getChangeListener().subscribe(data => {
            for (let i = 0; i < data.change.docs.length; i++) {
                /* this._zone.run(() => {
                    //this.people.push(data.change.docs[i]);
                }); */
            }
        });
    }

    public fetch() {
        return this.database.allDocs({include_docs: true});
    }

    public get(id: string) {
        return this.database.get(id);
    }

    public put(id: string, document: any) {
        document._id = id;
        //document.user = '1';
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

}

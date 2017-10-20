import { Injectable, EventEmitter } from '@angular/core';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';

@Injectable()
export class AppDefaultsService {
  private static Settings:any;
  private static http: Http;
  constructor(private _http: Http) { 
    AppDefaultsService.http = _http;

    // load default settings
    AppDefaultsService.getSettings();
  }

  public static getSettings(){
    return new Promise<any>((resolve, reject) => {
      if (this.Settings){
        resolve(this.Settings);
      } else {
        if (this.http){
          this.http.get('assets/app.json').toPromise().then(response => {
            this.Settings = response.json();
            resolve(this.Settings);
          }).catch(r=>console.log(r));
        } else {
          reject(false);
        }
      }
    });
  }

  public static isFileExist(file){
    return new Promise<any>((resolve, reject)=>{
      this.http.get(file).toPromise().then(r=>resolve(true)).catch(e=> {
        console.log(e);
        reject(e);
      });
    });
  }

}

export class AppServerDefaultsService {
  private static Settings:any;
  private static http: Http;
  protected static serverURL = 'http://52.187.174.120:5984/';
  public static events:EventEmitter<any> = new EventEmitter();
  
  public static knowladge_colors;

  constructor(private _http: Http ) {
  }

  public static init(){
    AppServerDefaultsService.getSettings().then(r=>{
      console.log(r);
    }).catch(r=>console.log(r));
  }

  public static getSettings(){
    return new Promise<any>((resolve, reject) => {
      if (this.Settings !== undefined){
        resolve(this.Settings);
      } else {
        let _pouchDBService = new PouchDB(this.serverURL + "stb_science", {skip_setup: true});
        _pouchDBService.get('settings').then((response:any) => {
          this.Settings = response;
          AppServerDefaultsService.knowladge_colors = response.knowladge_colors;
          AppServerDefaultsService.events.emit(true);
          resolve(this.Settings);
        }).catch(r=>{
          AppServerDefaultsService.events.emit(false);
          reject(false);
        });
      }
    });
  }

}


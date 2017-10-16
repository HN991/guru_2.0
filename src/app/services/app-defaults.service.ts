import { Injectable, EventEmitter } from '@angular/core';
import { Headers, Http } from '@angular/http';
import { PouchDBService } from './pouchdbservice.service';
import { UserdbService, knowladgeColor } from './userdb.service';

@Injectable()
export class AppDefaultsService {
  private static Settings:any;
  private static http: Http;
  constructor(private _http: Http) { 
    AppDefaultsService.http = _http;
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
          });
        } else {
          reject(false);
        }
      }
    });
  }

}


export class AppServerDefaultsService {
  private static Settings:any;
  private static http: Http;
  private static pouchDBService:PouchDBService;
  public static events:EventEmitter<any> = new EventEmitter();
  
  constructor(private _http: Http ) {
  }

  public static init(){
    AppServerDefaultsService.getSettings().then(r=>{
      console.log(r);
    });
  }

  public static getSettings(){
    return new Promise<any>((resolve, reject) => {
      if (this.Settings !== undefined){
        resolve(this.Settings);
      } else {
        let _pouchDBService:PouchDBService = new PouchDBService();
        _pouchDBService.databaseName = "stb_science";
        _pouchDBService.init();
        AppServerDefaultsService.pouchDBService = _pouchDBService;
        _pouchDBService.get('settings').then((response:any) => {
          this.Settings = response;
          UserdbService.setKnowladgeColors = response.knowladge_colors;
          resolve(this.Settings);
          AppServerDefaultsService.events.emit(true);
        }).catch(r=>{
          reject(false)
          AppServerDefaultsService.events.emit(false);
        });
      }
    });
  }

}


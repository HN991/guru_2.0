import { Injectable } from '@angular/core';
import { Headers, Http } from '@angular/http';
import { PouchDBService } from './pouchdbservice.service';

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

  constructor(private _http: Http ) {}

  public static getSettings(){
    return new Promise<any>((resolve, reject) => {
      if (this.Settings){
        resolve(this.Settings);
      } else {
        let _pouchDBService:PouchDBService = new PouchDBService();
        _pouchDBService.databaseName = "stb_science";
        _pouchDBService.init();
        AppServerDefaultsService.pouchDBService = _pouchDBService;
        _pouchDBService.get('settings').then(response => {
          this.Settings = response;
          resolve(this.Settings);
        }).catch(r=>
          reject(false)
        );
      }
    });
  }

}


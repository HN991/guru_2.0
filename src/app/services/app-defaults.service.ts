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

  private static knowladge_colors:Array<any> = [
    {"color":"red", "min":1, "max":25}, 
    {"color":"yellow", "min":26, "max":50}, 
    {"color":"blue", "min":51, "max":75}, 
    {"color":"green", "min":76, "max":100}
  ];

  constructor(private _http: Http ) {
  }

  public static init(){
    AppServerDefaultsService.getSettings();    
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
          this.knowladge_colors = response.knowladge_colors;
          resolve(this.Settings);
        }).catch(r=>
          reject(false)
        );
      }
    });
  }

  public static getKnowladgeColor(k){
    for (var index = 0; index < this.knowladge_colors.length; index++) {
      var element = this.knowladge_colors[index];
      if (k >= element.min && k <= element.max){
        return element.color;
      }
    }
    return "#cccccc";
  }

}


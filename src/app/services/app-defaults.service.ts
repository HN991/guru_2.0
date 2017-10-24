import { Injectable, EventEmitter } from '@angular/core';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';

@Injectable()
export class AppDefaultsService {
  public static LocalSettings:any;
  public static RemoteSettings:any;
  public static serverURL = 'http://52.187.174.120:5984/';
  private static http: Http;
  public static knowladge_colors;




  constructor(private http: Http) { 
  }

  public getLocalSettings(){
    return new Promise<any>((resolve, reject) => {
      if (AppDefaultsService.LocalSettings){
        resolve(AppDefaultsService.LocalSettings);
      } else {
        this.http.get('assets/app.json').toPromise().then(response => {
          AppDefaultsService.LocalSettings = response.json();
          resolve(AppDefaultsService.LocalSettings);
        }).catch(r => {
          reject(false);
          console.log(r);
        });
      }
    });
  }

  public getRemoteSettings(){
    return new Promise<any>((resolve, reject) => {
      if (AppDefaultsService.RemoteSettings !== undefined){
        resolve(AppDefaultsService.RemoteSettings);
      } else {
        let _pouchDBService = new PouchDB(AppDefaultsService.serverURL + "stb_science", {skip_setup: true});
        _pouchDBService.get('settings').then((response:any) => {
          AppDefaultsService.RemoteSettings = response;
          AppDefaultsService.knowladge_colors = response.knowladge_colors;
          resolve(AppDefaultsService.RemoteSettings);
        }).catch(r=>{
          this.http.get('assets/remort-settings.json').toPromise().then(response => {
            AppDefaultsService.LocalSettings = response.json();
            resolve(AppDefaultsService.LocalSettings);
          }).catch(rx => {
            console.log(rx);
            reject(false);
          });
        });
      }
    });
  }



}


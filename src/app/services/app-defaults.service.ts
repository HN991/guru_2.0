import { Injectable } from '@angular/core';
import { Headers, Http } from '@angular/http';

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

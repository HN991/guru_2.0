import { Injectable, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class AppDefaultsService {
  public static LocalSettings: any;
  public static RemoteSettings: any;
  public static knowledge_colors;

  constructor(private http: HttpClient) {
  }

  public getLocalSettings() {
    return new Promise<any>((resolve, reject) => {
      if (AppDefaultsService.LocalSettings) {
        resolve(AppDefaultsService.LocalSettings);
      } else {
        this.http.get('assets/app.json').toPromise().then((response:any) => {
          AppDefaultsService.LocalSettings = response.json();
          resolve(AppDefaultsService.LocalSettings);
        }).catch(r => {
          reject(false);
          console.log(r);
        });
      }
    });
  }

  public getRemoteSettings() {
    return new Promise<any>((resolve, reject) => {
      if (AppDefaultsService.RemoteSettings !== undefined) {
        resolve(AppDefaultsService.RemoteSettings);
      } else {
        this.http.get('assets/remort-settings.json').toPromise().then((response:any) => {
          AppDefaultsService.RemoteSettings = response.json();
          resolve(AppDefaultsService.LocalSettings);
        }).catch(rx => {
          console.log(rx);
          reject(false);
        });
      }
    });
  }



}


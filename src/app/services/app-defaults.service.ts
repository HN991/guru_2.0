import { Injectable, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isNumeric } from 'rxjs/internal-compatibility';
import { Common } from './common';
import { environment } from 'src/environments/environment';

@Injectable()
export class AppDefaultsService {
  public static LocalSettings: any;
  public static RemoteSettings: any;
  public static knowledge_colors;

  public static selected_grade;
  public static selected_subject;

  constructor(private http: HttpClient) {
  }

  public getLocalSettings() {
    return new Promise<any>((resolve, reject) => {
      if (AppDefaultsService.LocalSettings) {
        resolve(AppDefaultsService.LocalSettings);
      } else {
        this.http.get('assets/app.json').toPromise().then((response:any) => {
          AppDefaultsService.LocalSettings = response;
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
          AppDefaultsService.RemoteSettings = response;
          resolve(AppDefaultsService.LocalSettings);
        }).catch(rx => {
          console.log(rx);
          reject(false);
        });
      }
    });
  }

  public getChapterIcon(chapter){
    let web_xpath = Common.variables.data_root + Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject + "/";
    return (Common.variables.data_root !== undefined ? web_xpath : 'assets/') + `icons/course${chapter}.svg`;
  }

}


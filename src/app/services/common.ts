import { Injectable, EventEmitter, Inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { LOCAL_STORAGE, StorageService } from 'ngx-webstorage-service';

export class appVar {
  product:number
  product_price:string
  selected_grade:string
  selected_subject:string
  path:string
  data_root:string
  dbUrl:string
  isMobile:boolean
  time:number
}

export class Common {
  public static events: EventEmitter<any> = new EventEmitter();
  public static activationEvent: EventEmitter<any> = new EventEmitter();
  public static knowledgeEvents: EventEmitter<any> = new EventEmitter();

  public static appSettings:any = {};
  public static variables:appVar = new appVar();

  constructor(@Inject(LOCAL_STORAGE) private storage: StorageService) {}

  public static get_app_setting(key){
    try {
      return Common.appSettings.filter(x=> {return x.type == key})[0] || false;      
    } catch (error) {
      return false;
    }
  }

  public static arrayRealLength(array: Array<any>) {
    return array.filter((value) => { return value !== undefined && value !== null }).length;
  }

  public static shuffleArray(ary) {
    return ary
    .map((a) => ({sort: Math.random(), value: a}))
    .sort((a, b) => a.sort > b.sort ? 1 : -1)
    .map((a) => a.value);
  }

  public static isFileExist(http, file) {
    return new Promise<any>((resolve, reject) => {
      http.get(file, {responseType: 'arraybuffer'}).toPromise().then(r => resolve(true)).catch(e => {
        console.log(e);
        reject(e);
      });
    });
  }

  public static getThumbnail(c_chapter, c_unit, c_lesson, page) {
    const src = page.data.url[0].src.replace('.mp4', '');
    const li = src.lastIndexOf('/');
    const img = src.substr(li + 1, src.length - li) + '.jpg';
    
    const web_xpath = Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject + "/";
    if (Common.variables.data_root !== undefined) 
      return Common.variables.data_root + web_xpath + c_chapter + '/' + c_unit + '/' + c_lesson + '/' + img;
    else
      return `assets/data/${Common.variables.path}/` + c_chapter + '/' + c_unit + '/' + c_lesson + '/' + img;
  }

  public getThumbnail(c_chapter, c_unit, c_lesson, page) {
    return Common.getThumbnail(c_chapter, c_unit, c_lesson, page);
  }

  public get_settings(key){
    return this.storage.get("GLOBAL_"+key) || false;
  }

  public set_settings(key, value){
    this.storage.set("GLOBAL_"+key, value);
  }
}

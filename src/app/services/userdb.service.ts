import { NgZone, Injectable,EventEmitter } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { LogginService, User } from './user.service';

export class knowladgeEventData {
  chapter:number = 0;
  unit:number    = 0;
  lesson:number  = 0; 
  cknow:number   = 0;
  uknow:number   = 0;
  lknow:number   = 0;
}

@Injectable()
export class UserdbService extends PouchDBService {
  private userid = 1;
  private static instance:UserdbService;
  public static knowladgeEvents:EventEmitter<any> = new EventEmitter();

  constructor(username:string) {
    super();
    this.databaseName = "user_"+username;
    this.init();
  }

  static getInstance(){
    return new Promise((resolve, reject) => {      
      if (this.instance == undefined){
        LogginService.getUser().then((user:User)=>{
          this.instance = new UserdbService(user.userName);    
          resolve(this.instance);
        });
      } else {
        resolve(this.instance);
      }
    });
  }

  private static knowladgeMap:Array<any>;
  private static getKnowladge(){
    return new Promise((resolve, reject) => {
      this.getInstance().then((inst:UserdbService)=>{
        inst.get("knowladge").then((data:any)=>{
          resolve(data.knowlageMap);
        }).catch(()=>{
          resolve([]);
        })
      })
    });
  }

  static updateKnowladge(c_id,u_id,l_id, _know){
    this.getKnowladge().then(map=>{
      if (map[c_id] == undefined) {
        let lessons = [];
        lessons[l_id] = {knowladge:0};
        let units = [];
        units[u_id] = {knowladge:0, lessons:lessons};
        map[c_id] = {knowladge:0, units:units};
      }
      // If old knowladge have marked, we should remove it from chapter and unit
      let oldKnowladge = 0
      if (map[c_id] != undefined && map[c_id].units[u_id] != undefined 
        && map[c_id].units[u_id].lessons[l_id] != undefined)
          oldKnowladge = map[c_id].units[u_id].lessons[l_id].knowladge;
        
      let unitKnow = _know/map[c_id].units[u_id].lessons.length;
      let chapterKnow = unitKnow/map[c_id].units.length;

      map[c_id].knowladge += chapterKnow - oldKnowladge;
      map[c_id].units[u_id].knowladge += unitKnow - oldKnowladge;
      map[c_id].units[u_id].lessons[l_id].knowladge = _know;

      let data:knowladgeEventData = new knowladgeEventData();
      data.chapter = c_id;
      data.unit = u_id;
      data.lesson = l_id;
      data.cknow = map[c_id].knowladge;
      data.cknow = map[c_id].units[u_id].knowladge;
      data.cknow = _know;

      this.knowladgeEvents.emit(data);

      this.getInstance().then((inst:UserdbService)=>{
        inst.put("knowladge", {knowlageMap: map})
      });
    })
  }

  static getChapterKnowladge(c_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined)
          resolve (map[c_id].knowladge);
        else 
          resolve (0);
      })
    })
  }

  static getUnitKnowladge(c_id, u_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units[u_id] != undefined)
          resolve (map[c_id].units[u_id].knowladge);
        else
          resolve (0);
      })
    })
  }

  static getLessonKnowladge(c_id, u_id, l_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units[u_id] != undefined 
          && map[c_id].units[u_id].lessons[l_id] != undefined)
          resolve (map[c_id].units[u_id].lessons[l_id].knowladge);
        else
          resolve (0);
      })
    })
  }
}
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

<<<<<<< HEAD
  public getalltags(){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: {type: 'tags'}
            }).then(function (result) {
                resolve(result);
            }).catch(function (err) {
                resolve(err);
            });
        });
    }
}
=======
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
        lessons[l_id] = {knowladge:[0]};
        let units = [];
        units[u_id] = {knowladge:[0], lessons:lessons};
        map[c_id] = {knowladge:[0], units:units};
      }

      if (map[c_id].units[u_id] == undefined) {
        let lessons = [];
        lessons[l_id] = {knowladge:[0]};
        map[c_id].units[u_id] = {knowladge:[0], lessons:lessons};
      }
      
      if (map[c_id].units[u_id].lessons[l_id] == undefined) {
        map[c_id].units[u_id].lessons[l_id] = {knowladge:[0]};
      }

      // If old knowladge have marked, we should remove it from chapter and unit
      let oldKnowladge = 0
      if (map[c_id] != undefined 
          && map[c_id].units[u_id] != undefined 
          && map[c_id].units[u_id].lessons[l_id] != undefined
          && map[c_id].units[u_id].lessons[l_id].knowladge.length > 0){
        let o = map[c_id].units[u_id].lessons[l_id].knowladge;
        oldKnowladge = o[o.length-1];
      }

      let lessonCount = map[c_id].units[u_id].lessons.length;
      let unitCount = map[c_id].units.length;

      let unitKnow = _know;
      for (let index = 0; index < map[c_id].units[u_id].lessons.length; index++) {
        if (index !== l_id){
          let lesson = map[c_id].units[u_id].lessons[index];
          if (lesson !== undefined) unitKnow += lesson.knowladge[lesson.knowladge.length - 1];
        }
      }

      unitKnow = unitKnow/lessonCount;
      let chapterKnow = unitKnow;
      for (let index = 0; index < map[c_id].units.length; index++) {
        if (index !== u_id){
          let unit = map[c_id].units[index];
          if (unit !== undefined) chapterKnow += unit.knowladge[unit.knowladge.length - 1];
        }
      }
      chapterKnow = chapterKnow/unitCount

      map[c_id].knowladge.push(chapterKnow);
      
      map[c_id].units[u_id].knowladge.push(unitKnow);
      
      map[c_id].units[u_id].lessons[l_id].knowladge.push(_know);

      let data:knowladgeEventData = new knowladgeEventData();
      data.chapter = c_id;
      data.unit = u_id;
      data.lesson = l_id;
      data.cknow = chapterKnow;
      data.uknow = unitKnow;
      data.lknow = _know;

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
          resolve (map[c_id].knowladge[map[c_id].knowladge.length-1]);
        else 
          resolve (0);
      })
    })
  }

  static getUnitKnowladge(c_id, u_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units[u_id] != undefined){
          let o = map[c_id].units[u_id].knowladge;
          resolve (o[o.length -1]);
        }
        else
          resolve (0);
      })
    })
  }

  static getLessonKnowladge(c_id, u_id, l_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units[u_id] != undefined 
          && map[c_id].units[u_id].lessons[l_id] != undefined){
            let o = map[c_id].units[u_id].lessons[l_id].knowladge;
            resolve (o[o.length -1]);
          }
        else
          resolve (0);
      })
    })
  }
}
>>>>>>> 4c6fa2445873b6719e2d5732c43ec6424251bc7e

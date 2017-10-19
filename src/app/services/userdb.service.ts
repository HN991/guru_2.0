import { NgZone, Injectable,EventEmitter } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { LogginService, User } from './loggin.service';

@Injectable()
export class UserdbService extends PouchDBService {
  private static instance:UserdbService;
  private static knowladge_colors:Array<knowladgeColor> = [
    {"color":"red", "min":0, "max":25}, 
    {"color":"yellow", "min":26, "max":50}, 
    {"color":"blue", "min":51, "max":75}, 
    {"color":"green", "min":76, "max":100}
  ];

  public static knowladgeEvents:EventEmitter<any> = new EventEmitter();
  
  constructor() {
    super();
    //UserdbService.instance = this;
  }

  public put(id: string, document: any) {
    return new Promise((resolve, reject) => {
      super.put(id, document).then(r=>{
        this.database.compact();
        resolve(r);
      }).catch(error=>reject(error));
    });
  }

  public static init(username:string){
    console.log("Initialize the user db");
    UserdbService.instance.databaseName = "user_"+username;
    UserdbService.instance.init();
  }

  private static callOnce:Boolean = false;
  public static getInstance(){
    return new Promise((resolve, reject) => {      
      if (UserdbService.instance == undefined && this.callOnce == false){
        LogginService.getUser().then((user:User)=>{
          UserdbService.instance = new UserdbService();
          UserdbService.init(user.userName);    
          resolve(UserdbService.instance);
        }).catch(er=> console.log(er));
        this.callOnce = true;
      } else if (UserdbService.instance == undefined && this.callOnce){
        setTimeout(() => {
          this.getInstance().then(inst=>{
            resolve(inst);
          });
        }, 100);
      } else {
        resolve(UserdbService.instance);
      }
    });
  }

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

  private static knowladgeMap:Array<any>;
  public static getKnowladge(){
    return new Promise((resolve, reject) => {
      UserdbService.getInstance().then((inst:UserdbService)=>{
        inst.get("knowladge").then((data:any)=>{
          resolve(data.knowlageMap);
        }).catch(()=>{
          resolve([]);
        })
      }).catch(r=>console.log(r));
    });
  }

  public static updateKnowladge(c_id,u_id,l_id, _know){
    UserdbService.getKnowladge().then(map=>{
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
          if (lesson !== undefined && lesson !== null) unitKnow += lesson.knowladge[lesson.knowladge.length - 1];
        }
      }

      unitKnow = unitKnow/lessonCount;
      let chapterKnow = unitKnow;
      for (let index = 0; index < map[c_id].units.length; index++) {
        if (index !== u_id){
          let unit = map[c_id].units[index];
          if (unit !== undefined && unit !== null) chapterKnow += unit.knowladge[unit.knowladge.length - 1];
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

      UserdbService.knowladgeEvents.emit(data);

      UserdbService.getInstance().then((inst:UserdbService)=>{
        inst.put("knowladge", {knowlageMap: map})
      }).catch(r=>console.log(r));
    }).catch(r=>console.log(r));
  }

  public static getChapterKnowladge(c_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined)
          resolve (map[c_id].knowladge[map[c_id].knowladge.length-1]);
        else 
          resolve (-1);
      }).catch(r=>console.log(r));
    })
  }

  public static getUnitKnowladge(c_id, u_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units[u_id] != undefined){
          let o = map[c_id].units[u_id].knowladge;
          resolve (o[o.length -1]);
        }
        else
          resolve (-1);
      }).catch(r=>console.log(r));
    });
  }

  public static getLessonKnowladge(c_id, u_id, l_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units[u_id] != undefined 
          && map[c_id].units[u_id].lessons[l_id] != undefined){
            let o = map[c_id].units[u_id].lessons[l_id].knowladge;
            resolve (o[o.length -1]);
          }
        else
          resolve (-1);
      }).catch(r=>console.log(r));
    })
  }

  public static set setKnowladgeColors(data:Array<knowladgeColor>){
    this.knowladge_colors = data;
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


export class knowladgeEventData {
  chapter:number = 0;
  unit:number    = 0;
  lesson:number  = 0; 
  cknow:number   = 0;
  uknow:number   = 0;
  lknow:number   = 0;
}

export class knowladgeColor{
  color:string;
  min:number;
  max:number;
}

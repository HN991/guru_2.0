import { NgZone, Injectable,EventEmitter } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { LogginService, User } from './loggin.service';

@Injectable()
export class UserdbService extends PouchDBService {
  private static knowladge_colors:Array<knowladgeColor> = [
    {'color': 'red', 'min': 0, 'max': 25}, 
    {'color': 'yellow', 'min': 26, 'max': 50}, 
    {'color': 'blue', 'min': 51, 'max': 75}, 
    {'color': 'green', 'min': 76, 'max': 100}
  ];

  public knowladgeEvents:EventEmitter<any> = new EventEmitter();
  public loaded:EventEmitter<any> = new EventEmitter();
  public isLoaded = false;

  constructor() {
    super();
    this.dbReadOnly = false;
  }

  public put(id: string, document: any) {
    return new Promise((resolve, reject) => {
      super.put(id, document).then(r=>{
        this.database.compact();
        resolve(r);
      }).catch(error=>reject(error));
    });
  }


  private hexencode(str){
    let hex, i;
    let result = '';
    for (i=0; i<str.length; i++) {
        hex = str.charCodeAt(i).toString(16);
        result += (hex).slice(-4);
    }
    return result;
  }
  // tslint:disable-next-line:member-ordering
  public init(){
    console.log('Initialize the user db', LogginService.userData.userName);
    this.databaseOptions = {
        skip_setup : false
      }
    if(LogginService.userData.userName !== 'guest'){
      this.databaseName = 'userdb-' + this.hexencode(LogginService.userData.userName);
    }else{
      this.databaseName = 'userdb-guest';
      this.dbLocalOnly = true;
    }
    console.log(this.databaseName);
    const promise = super.init();
    this.isLoaded = true;
    this.loaded.emit();
    return promise;
  }

  private static callOnce:Boolean = false;
  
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

  public getKnowladge(){
    return new Promise((resolve, reject) => {
        this.get('knowladge').then((data:any)=>{
          resolve(data.knowlageMap);
        }).catch(()=>{
          resolve([]);
        });
    });
  }

  public updateKnowladge(c_id,u_id,l_id, _know, grade:number = 0){
    this.getKnowladge().then(map=>{
      // Pre definition for map
      
      if (map == undefined) map = [];
      if (map[c_id] == undefined) map[c_id] = {knowladge:[], grade:[]};
      if (map[c_id].units == undefined) map[c_id].units = [];
      if (map[c_id].units[u_id] == undefined) map[c_id].units[u_id] = {knowladge:[], grade:[]};
      if (map[c_id].units[u_id].lessons == undefined) map[c_id].units[u_id].lessons = [];
      if (map[c_id].units[u_id].lessons[l_id] == undefined) 
          map[c_id].units[u_id].lessons[l_id] = {knowladge:[], grade:[]};
      
      /* 
        if (map[c_id] == undefined) {
          let lessons = [];
          lessons[l_id] = {knowladge:[0]};
          let units = [];
          units[u_id] = {knowladge:[0], lessons:lessons};
          map[c_id] = {knowladge:[0], units:units}; 
        }*/
        /* if (map[c_id].units && map[c_id].units[u_id] == undefined) {
          let lessons = [];
          lessons[l_id] = {knowladge:[0]};
          map[c_id].units[u_id] = {knowladge:[0], lessons:lessons};
        } 
        */
        /* if (map[c_id].units[u_id].lessons && map[c_id].units[u_id].lessons[l_id] == undefined) {
          map[c_id].units[u_id].lessons[l_id] = {knowladge:[0]};
        } 
      */

      // --------------------

      // Adding lesson grade
      if (map[c_id].units[u_id].lessons[l_id].grade == undefined)
        map[c_id].units[u_id].lessons[l_id].grade = [];

      map[c_id].units[u_id].lessons[l_id].knowladge.push(_know);
      map[c_id].units[u_id].lessons[l_id].grade.push(Number(grade));

      // If old knowladge have marked, we should remove it from chapter and unit
      let oldKnowladge = 0
      if (map[c_id] != undefined 
          && map[c_id].units[u_id] != undefined 
          && map[c_id].units[u_id].lessons[l_id] != undefined
          && map[c_id].units[u_id].lessons[l_id].knowladge.length > 0){
        let o = map[c_id].units[u_id].lessons[l_id].knowladge;
        oldKnowladge = o[o.length-1];
      }

      // get lesson count that actually have knowladge
      let lessonCount = map[c_id].units[u_id].lessons.length - 1;
      
      // get unit count that actually have knowladge
      let unitCount = map[c_id].units.length - 1;
      
/*       let unitKnow = 0, unitGrade = 0;
      for (let index = 1; index < lessonCount+1; index++) {
        if (index !== l_id){
          let lesson = map[c_id].units[u_id].lessons[index];
          
          if (lesson !== undefined 
            && lesson.knowladge[lesson.knowladge.length - 1]) 
            unitKnow += lesson.knowladge[lesson.knowladge.length - 1];
          
            if (lesson !== undefined 
            && lesson.grade[lesson.grade.length - 1]) 
            unitGrade += Number(lesson.grade[lesson.grade.length - 1]);
        }
      }
      unitKnow = unitKnow/lessonCount;
      map[c_id].units[u_id].knowladge.push(unitKnow);
      map[c_id].units[u_id].grade.push(unitGrade);

      let chapterKnow = 0, chapterGrade = 0;
      for (let index = 1; index < unitCount+1; index++) {
        if (index !== u_id){
          let unit = map[c_id].units[index];

          if (unit !== undefined && unit !== null && 
            unit.knowladge[unit.knowladge.length - 1] !== undefined) 
              chapterKnow += unit.knowladge[unit.knowladge.length - 1];

          if (unit !== undefined && unit !== null && 
            unit.grade[unit.grade.length - 1] !== undefined) 
              chapterGrade += Number(unit.grade[unit.grade.length - 1]);
        }
      }
      chapterKnow = chapterKnow/unitCount;

      map[c_id].knowladge.push(chapterKnow);
      map[c_id].grade.push(chapterGrade); 
*/

      let unitKnow = 0, unitGrade = 0;
      for (let i = 1; i <= lessonCount; i++) {
        let ks = 0, gs = 0;
        let k = map[c_id].units[u_id].lessons[i].knowladge;
        for (let j = 0; j < k.length; j++) if (k !== undefined) ks += k[j];        
        ks = ks/k.length;
        unitKnow += ks;

        let g = map[c_id].units[u_id].lessons[i].grade;
        for (let j = 0; j < g.length; j++) if (g !== undefined) gs += g[j];
        gs = gs/g.length;
        unitGrade += gs;
      }
      unitKnow  = unitKnow/unitCount;
      unitGrade = unitGrade/unitCount;
      map[c_id].units[u_id].knowladge.push(unitKnow);
      map[c_id].units[u_id].grade.push(unitGrade);

      let chapterKnow = 0, chapterGrade = 0;
      for (let i = 1; i <= unitCount; i++) {
        let ks = 0, gs = 0;
        let k = map[c_id].units[i].knowladge;
        for (let j = 0; j < k.length; j++) if (k !== undefined) ks += k[j];
        ks = ks/k.length;
        chapterKnow += ks;
      
        let g = map[c_id].units[i].grade;
        for (let j = 0; j < g.length; j++) if (g !== undefined) gs += g[j];
        gs = gs/g.length;
        chapterGrade += gs;
      }
      chapterKnow  = chapterKnow/unitCount;
      chapterGrade = chapterGrade/unitCount;

      map[c_id].knowladge.push(chapterKnow);
      map[c_id].grade.push(chapterGrade);
      
      let data:knowladgeEventData = new knowladgeEventData();
      data.chapter = c_id;
      data.unit = u_id;
      data.lesson = l_id;
      data.cknow = chapterKnow;
      data.uknow = unitKnow;
      data.lknow = _know;

      this.knowladgeEvents.emit(data);

      this.put('knowladge', {knowlageMap: map})
      }).catch(r=>console.log(r));
  }

  public updateChapterKnowladge(c_id,  _know, grade:any = 0){
    this.getKnowladge().then(map=>{
      // Pre definition for map
      if (map[c_id] == undefined) {
        map[c_id] = {knowladge:[0], grade:[0]};
      }
      // --------------------

      // Adding lesson knowladge
      if (map[c_id].grade == undefined) map[c_id].grade = [];

      map[c_id].knowladge.push(_know);
      map[c_id].grade.push(grade);

      this.put('knowladge', {chapterKnowlageMap: map})
      }).catch(r=>console.log(r));
  }

  public getChapterKnowladge(c_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined)
          resolve (map[c_id].knowladge[map[c_id].knowladge.length-1]);
        else 
          resolve (-1);
      }).catch(r=>console.log(r));
    })
  }

  public getUnitKnowladge(c_id, u_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units != undefined && map[c_id].units[u_id] != undefined){
          let o = map[c_id].units[u_id].knowladge;
          resolve (o[o.length -1]);
        }
        else
          resolve (-1);
      }).catch(r=>console.log(r));
    });
  }

  public getLessonKnowladge(c_id, u_id, l_id){
    return new Promise((resolve, reject) => {
      this.getKnowladge().then(map=>{
        if (map[c_id] != undefined && map[c_id].units && map[c_id].units[u_id] != undefined 
          && map[c_id].units[u_id].lessons != undefined && map[c_id].units[u_id].lessons[l_id] != undefined){
            let o = map[c_id].units[u_id].lessons[l_id].knowladge;
            resolve (o[o.length -1]);
          }
        else
          resolve (-1);
      }).catch(r=>console.log(r));
    })
  }

  public setKnowladgeColors(data:Array<knowladgeColor>){
    UserdbService.knowladge_colors = data;
  }

  public getKnowladgeColor(k){
    for (var index = 0; index < UserdbService.knowladge_colors.length; index++) {
      var element = UserdbService.knowladge_colors[index];
      if (k >= element.min && k <= element.max){
        return element.color;
      }
    }
    return '#cccccc';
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

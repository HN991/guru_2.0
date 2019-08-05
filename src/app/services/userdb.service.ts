import { NgZone, Injectable, EventEmitter } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { LogginService, User } from './loggin.service';
import { Common } from './common';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class UserdbService extends PouchDBService {
  private static knowledge_colors: Array<knowledgeColor> = [
    {'color': 'red', 'min': 0, 'max': 25},
    {'color': 'yellow', 'min': 26, 'max': 50},
    {'color': 'blue', 'min': 51, 'max': 75},
    {'color': 'green', 'min': 76, 'max': 100}
  ];

  private static callOnce: Boolean = false;

  private static KMap: any;

  public knowledgeEvents: EventEmitter<any> = new EventEmitter();
  public loadedEvent: EventEmitter<any> = new EventEmitter();
  public isLoaded = false;

  public static hexencode(str) {
    let hex, i;
    let result = '';
    for (i = 0; i < str.length; i++) {
        hex = str.charCodeAt(i).toString(16);
        result += (hex).slice(-4);
    }
    return result;
  }

  constructor(public http: HttpClient) {
    super(http);
    this.dbReadOnly = false;
  }

  public put(id: string, document: any) {
    return new Promise((resolve, reject) => {
      super.put(id, document).then(r => {
        this.database.compact();
        resolve(r);
      }).catch(error => reject(error));
    });
  }

  // tslint:disable-next-line:member-ordering
  public init() {
    console.log('Initialize the user db', LogginService.userData.userName);
    this.databaseOptions = {
        skip_setup : false
      }
    if (LogginService.userData.userName !== 'guest') {
      this.databaseName = 'userdb-' + UserdbService.hexencode(LogginService.userData.userName);
    } else {
      this.databaseName = 'userdb-guest';
      this.dbLocalOnly = true;
    }
    console.log(this.databaseName);
    const promise = super.init();
    this.isLoaded = true;
    this.loadedEvent.emit();
    return promise;
  }

  public getalltags() {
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

  public getKnowledge() {
    return new Promise((resolve, reject) => {
        this.get('knowledge').then((data: any) => {
          if (data === undefined) { data = {knowledgeMap: []} }
          UserdbService.KMap = data;
          if (UserdbService.KMap.knowledgeMap === undefined) { UserdbService.KMap.knowledgeMap = []; }
          // if (UserdbService.KMap.chapterknowledgeMap === undefined) UserdbService.KMap.chapterknowledgeMap = [];
          resolve(UserdbService.KMap);
        }).catch(() => {
          UserdbService.KMap = {knowledgeMap: []}
          resolve(UserdbService.KMap);
        });
    });
  }

  public updateKnowledge(c_id, u_id, l_id, _know, grade: number = 0) {
    // this.getKnowledge().then((kmap:any)=>{
      // Pre definition for map
      let map = UserdbService.KMap.knowledgeMap;
      if (map == undefined) { map = []; }
      if (map[c_id] == undefined) { map[c_id] = {knowledge: [], grade: []}; }
      if (map[c_id].units == undefined) { map[c_id].units = []; }
      if (map[c_id].units[u_id] == undefined) { map[c_id].units[u_id] = {knowledge: [], grade: []}; }
      if (map[c_id].units[u_id].lessons == undefined) { map[c_id].units[u_id].lessons = []; }
      if (map[c_id].units[u_id].lessons[l_id] == undefined) {
          map[c_id].units[u_id].lessons[l_id] = {knowledge: [], grade: []};
      }
      // --------------------

      // Adding lesson grade
      if (map[c_id].units[u_id].lessons[l_id].grade == undefined) {
        map[c_id].units[u_id].lessons[l_id].grade = [];
      }

      map[c_id].units[u_id].lessons[l_id].knowledge.push(_know);
      map[c_id].units[u_id].lessons[l_id].grade.push(Number(grade));

      /*       // get lesson count that actually have knowledge
            let lessonCount = this.arrayRealLength(map[c_id].units[u_id].lessons);

            // get unit count that actually have knowledge
            let unitCount = this.arrayRealLength(map[c_id].units);

            let unitKnow = 0, unitGrade = 0;
            for (let i = 1; i <= map[c_id].units[u_id].lessons.length -1; i++) {
              let ks = 0, gs = 0;
              let k = map[c_id].units[u_id].lessons[i].knowledge;
              for (let j = 0; j < k.length; j++)
                if (k !== undefined && k[j] !== null && !isNaN(k[j])) ks += k[j];
              ks = ks/k.length;
              unitKnow += ks;

              let g = map[c_id].units[u_id].lessons[i].grade;
              for (let j = 0; j < g.length; j++)
                if (g !== undefined && g[j] !== null && !isNaN(g[j])) gs += g[j];
              gs = gs/g.length;
              unitGrade += gs;
            }
            unitKnow  = (unitKnow/lessonCount);
            unitGrade = (unitGrade/lessonCount);
            map[c_id].units[u_id].knowledge.push(unitKnow);
            map[c_id].units[u_id].grade.push(unitGrade);

            let chapterKnow = 0, chapterGrade = 0;
            for (let i = 1; i <= map[c_id].units.length - 1; i++) {
              let ks = 0, gs = 0;
              if (map[c_id].units[i] !== undefined) {
                let k = map[c_id].units[i].knowledge;
                  for (let j = 0; j < k.length; j++)
                  if (k !== undefined && k[j] !== null && !isNaN(k[j])) ks += k[j];
                ks = ks/k.length;
              }
              chapterKnow += ks;

              if (map[c_id].units[i] !== undefined){
                let g = map[c_id].units[i].grade;
                for (let j = 0; j < g.length; j++)
                  if (g !== undefined && g[j] !== null && !isNaN(g[j])) gs += g[j];
                gs = gs/g.length;
              }
              chapterGrade += gs;
            }
            chapterKnow  = chapterKnow/unitCount;
            chapterGrade = chapterGrade/unitCount;

            map[c_id].knowledge.push(chapterKnow);
            map[c_id].grade.push(chapterGrade);
      */

      const data: knowledgeEventData = new knowledgeEventData();
      data.chapter = c_id;
      data.unit = u_id;
      data.lesson = l_id;
      data.l_know = _know;
      data.l_grade = _know;

      UserdbService.KMap.knowledgeMap = map;

      // this.put('knowledge', UserdbService.KMap).then( ()=> this.knowledgeEvents.emit(data) );
      this.safePut('knowledge', (doc) => { return UserdbService.KMap; })
        .then( () => this.knowledgeEvents.emit(data) );

    // }).catch(r=>console.log(r));
  }

  public updateUnitKnowledge(c_id, u_id, _u_know, _u_grade: number = 0, _allLessonsCount = 0, _allunitscount = 0) {
    // this.getKnowledge().then((kmap:any)=>{

      // Pre definition for map
      let map = UserdbService.KMap.knowledgeMap;
      if (map == undefined) { map = []; }
      if (map[c_id] == undefined) { map[c_id] = {knowledge: [], knowledge_avg: [], grade: []}; }
      if (map[c_id].units == undefined) { map[c_id].units = []; }
      if (map[c_id].units[u_id] == undefined) { map[c_id].units[u_id] = {knowledge: [], knowledge_avg: [], grade: []}; }
      if (map[c_id].units[u_id].lessons == undefined) { map[c_id].units[u_id].lessons = []; }
      // --------------------

      // get unit count that actually have knowledge
      let lessonCount = Common.arrayRealLength(map[c_id].units[u_id].lessons);
      if (lessonCount == 0) { lessonCount = 1; }
      let unitCount = Common.arrayRealLength(map[c_id].units);
      if (unitCount == 0) { unitCount = 1; }

      /* if (map[c_id].units[u_id].knowledge_avg === undefined) map[c_id].units[u_id].knowledge_avg = [];
      map[c_id].units[u_id].knowledge_avg.push(Math.round(_u_know/_allLessonsCount)); */
      map[c_id].units[u_id].knowledge.push(Math.round(_u_know)); /// lessonCount));
      map[c_id].units[u_id].grade.push(Math.round(_u_grade / lessonCount));

      let chapterKnow = 0, chapterGrade = 0;
      for (let i = 1; i <= map[c_id].units.length - 1; i++) {
        let ks = 0, gs = 0;
        if (map[c_id].units[i]) {
          if (map[c_id].units[i].knowledge !== undefined) {
            const k = map[c_id].units[i].knowledge;
            /* for (let j = 0; j < k.length; j++)
              if (k && k[j] !== null && k[j] !== Infinity && !isNaN(k[j])) ks += k[j]; */
              if (Array.isArray(k)) {
                const j = k.length - 1;
                if (k[j] !== null && k[j] !== Infinity && !isNaN(k[j])) { ks = k[j]; }
              }
          }

          if (map[c_id].units[i].grade) {
            const g = map[c_id].units[i].grade;
            /* for (let j = 0; j < g.length; j++)
              if (g && g[j] !== null && g[j] !== Infinity && !isNaN(g[j])) gs += g[j];
            */

            if (Array.isArray(g)) {
              const j = g.length - 1;
              if (g[j] !== null && g[j] !== Infinity && !isNaN(g[j])) {gs = g[j]; }
            }

          }
        }
        chapterKnow += ks;
        chapterGrade += gs;
      }
      // let chapterKnowAvg  = Math.round(chapterKnow/_allunitscount);
      chapterKnow  = Math.round(chapterKnow / unitCount);
      if (chapterKnow > 100) { chapterKnow = 100; }
      chapterGrade = chapterGrade / unitCount;

      /* if (map[c_id].knowledge_avg === undefined) map[c_id].knowledge_avg = [];
      map[c_id].knowledge_avg.push(chapterKnowAvg); */
      map[c_id].knowledge.push(chapterKnow);
      map[c_id].grade.push(chapterGrade);

      const data: knowledgeEventData = new knowledgeEventData();
      data.chapter = c_id;
      data.unit = u_id;
      data.c_know = chapterKnow;
      data.c_grade = chapterGrade;
      data.u_know = _u_know;
      data.u_grade = _u_grade;

      UserdbService.KMap.knowledgeMap = map;

      // this.put('knowledge', UserdbService.KMap).then( ()=> this.knowledgeEvents.emit(data) );
      this.safePut('knowledge', (doc) => { return UserdbService.KMap; })
        .then( () => this.knowledgeEvents.emit(data) );
    // }).catch(r=>console.log(r));
  }





  public getChapterGrades() {
    return new Promise((resolve, reject) => {
        this.get('chapterGrades').then((data: any) => {
          if (data === undefined) { data = {chapterknowledgeMap: []}; }
          if (data.chapterknowledgeMap === undefined) { data.chapterknowledgeMap = []; }
          resolve(data);
        }).catch(() => {
          resolve({chapterknowledgeMap: []});
        });
    });
  }



  public updateChapter_Exam_grade(c_id, grade: any = 0) {
    this.getChapterGrades().then( (kmap: any) => {

      let map = kmap.chapterknowledgeMap;

      // Pre definition for map
      if (map == undefined) { map = []; }
      if (map[c_id] == undefined) { map[c_id] = {grade: []}; }
      // --------------------

      // Adding lesson knowledge
      if (map[c_id].grade == undefined) { map[c_id].grade = []; }

      // map[c_id].knowledge.push(_know);
      map[c_id].grade.push(grade);

      kmap.chapterknowledgeMap = map;

      this.put('chapterGrades', kmap).then(() => this.knowledgeEvents.emit({}) );
    }).catch(r => console.log(r));
  }

  public getChapter_Exam_grade(c_id) {
    return new Promise((resolve, reject) => {
      this.getChapterGrades().then((kmap: any) => {
        if (kmap.chapterknowledgeMap === undefined) {
          resolve (0);
          return;
        }
        const map = kmap.chapterknowledgeMap;
        if (map[c_id] && map[c_id].grade) {
          resolve (map[c_id].grade[map[c_id].grade.length - 1]);
        } else {
          resolve (0);
        }
      }).catch(r => console.log(r));
    })
  }

  public getChapterKnowledge(c_id) {
    return new Promise((resolve, reject) => {
      this.getKnowledge().then((kmap: any) => {
        if (kmap.knowledgeMap === undefined) {
          resolve (-1);
          return;
        }
        const map = kmap.knowledgeMap;
        if (map[c_id]) {
          resolve (map[c_id].knowledge[map[c_id].knowledge.length - 1]);
        } else {
          resolve (-1);
        }
      }).catch(r => console.log(r));
    })
  }

  public updateFinal_Exam_grade(grade: any = 0) {
    this.get('finalQuizGrades').then( (kmap: any) => {
      if (!kmap) { kmap = {grades: []} }
      if (!kmap.grades) { kmap.grades = []; }
      kmap.grades.push(grade);
      this.put('finalQuizGrades', kmap).then(() => this.knowledgeEvents.emit({}) );
    }).catch(r => {
      this.put('finalQuizGrades', {grades: [grade]}).then(() => this.knowledgeEvents.emit({}) );
      console.log(r);
    });
  }

  public getFinal_Exam_grade() {
    return new Promise((resolve, reject) => {
      this.get('finalQuizGrades').then((kmap: any) => {
        if (kmap.grades) {
          resolve (kmap.grades);
          return;
        }
        resolve ([0]);
      }).catch(r => console.log(r));
    })
  }


  public getUnitKnowledge(c_id, u_id) {
    return new Promise((resolve, reject) => {
      this.getKnowledge().then((kmap: any) => {
        if (kmap.knowledgeMap === undefined) {
          resolve (-1);
          return;
        }
        const map = kmap.knowledgeMap;

        if (map[c_id] !== undefined
          && map[c_id].units !== undefined
          && map[c_id].units[u_id] !== undefined) {
          const o = map[c_id].units[u_id].knowledge;
          resolve (o[o.length - 1]);
        } else {
          resolve (-1);
        }
      }).catch(r => console.log(r));
    });
  }

  public getLessonKnowledge(c_id, u_id, l_id) {
    return new Promise((resolve, reject) => {
      this.getKnowledge().then((kmap: any) => {
        if (kmap.knowledgeMap === undefined) {
          resolve (-1);
          return;
        }
        const map = kmap.knowledgeMap;
        if (map[c_id] !== undefined && map[c_id].units !== undefined
          && map[c_id].units[u_id] !== undefined
          && map[c_id].units[u_id].lessons !== undefined
          && map[c_id].units[u_id].lessons[l_id] !== undefined) {
            const o = map[c_id].units[u_id].lessons[l_id].knowledge;
            resolve (o[o.length - 1]);
          } else {
          resolve (-1);
        }
      }).catch(r => console.log(r));
    })
  }

  public setKnowledgeColors(data: Array<knowledgeColor>) {
    UserdbService.knowledge_colors = data;
  }

  public getKnowledgeColor(k) {
    for (let index = 0; index < UserdbService.knowledge_colors.length; index++) {
      const element = UserdbService.knowledge_colors[index];
      if (k >= element.min && k <= element.max) {
        return element.color;
      }
    }
    return '#cccccc';
  }
}

export class knowledgeEventData {
  chapter = 0;
  unit    = 0;
  lesson  = 0;
  c_know   = 0;
  c_grade   = 0;
  u_know   = 0;
  u_grade   = 0;
  l_know   = 0;
  l_grade   = 0;
}

export class knowledgeColor {
  color: string;
  min: number;
  max: number;
}

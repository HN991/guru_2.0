import { Injectable, EventEmitter } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { UserdbService } from './userdb.service';
import { HttpClient } from '@angular/common/http';

import { LogginService } from './loggin.service';
import { List } from 'immutable';
import { Chapter } from '../models/chapter.model';
import { Unit } from '../models/unit.model';
import { Lesson } from '../models/lesson.model';

import { AppDefaultsService } from './app-defaults.service';
import { Common } from './common';
import { environment } from '../../environments/environment';
import { ChapterQuestionBankService } from './chapter-question-bank.service';
import { QuestionBankDBService } from './questionbank.dbservice.service';
import { InteractiveDBService } from './interactive.dbservice.service';

export class Exam {
  id: number;
  name = '';
  data: any;
  lessonId: number;
  time = 10; // in seconds
  maxgrade = 100; // in percentage 100%
  passgrade = 80; // in percentage 80%
}
export class Activity {
  id: number;
  name = '';
  type = '';
  data: any;
  lessonId: number;
}
export class Content {}
export class Textbook {
  id: number;
  url: string;
}
export class Shortnote {
  id: number;
  url: string;
}

@Injectable()
export class mainDB extends PouchDBService {
  private unit_json:String;
  public chapters: List<Chapter>;
  public price: String;
  public courseid: Number;
  public free: Boolean;


  private _init_call_1:any;

  constructor(public http: HttpClient) {
    super(http);
    this.init();
  }

  init(){
    if (this._init_call_1) return this._init_call_1;

    this.databaseName = Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject;
    this.local = 'assets/db/' + Common.variables.selected_grade + "/" + this.databaseName;
    this.json = ''; //'assets/chapters.json';
    this.unit_json = 'assets/chapter_';
    this.dbReadOnly = true;

    this._init_call_1 = new Promise((resolve, reject) => {
      super.init().then(()=>{
        this.get('chapters').then((result: any) => {
          
          let promises = [];

          let tmp = List<Chapter>();

          this.price = result.price; 
          this.courseid = result.courseid; 
          this.free = result.free;
          
          result.chapters.forEach((elem) => {
            promises.push(new Promise((resolve, reject) => {
              let ch = new Chapter(elem);
              const i = elem.id;
              const dbName = `chapter_${ch.id}`;
              let units = List<Unit>();
              this.get(dbName).then((result: any) => {
        
                result.units.forEach(elem => {

                  let un = new Unit(elem);

                  let les = List<Lesson>();
                  const lessons: any = un.lessons;
                  for (let i = 0; i < lessons.length; i++) {
                    let ls: Lesson = new Lesson(lessons[i]);
                    if (ls.free == undefined) ls.setFree(false); 
                    les = les.push(ls);
                  };

                  // console.log(les);
                  un = un.setLessons(les);
                  if (un.free == undefined) un.setFree(false); 
                  units = units.push(un);
                });

                ch = ch.setUnits(units);
                tmp = tmp.push(ch);      
                resolve(true);
              }).catch(error => {
                this.http.get(`${this.unit_json}${i}.json?` + Date.now())
                  .toPromise().then((result: any) => {
        
                    result.units.forEach(elem => {
                      let un = new Unit(elem);
        
                      let les = List<Lesson>();
                      const lessons: any = un.lessons;
                      for (let i = 0; i < lessons.length; i++) {
                        let ls: Lesson = new Lesson(lessons[i]);
                        if (ls.free == undefined) ls.setFree(false); 
                        les = les.push(ls);
                      };
                      un = un.setLessons(les);

                      if (un.free == undefined) un.setFree(false); 
        
                      units = units.push(un);
                    });
        
                    ch = ch.setUnits(units);
                    tmp = tmp.push(ch);
                    resolve(true);
                  }).catch(r => {
                    console.log(r);
                    ch = ch.setUnits(List<Unit>());
                    tmp = tmp.push(ch);
                    resolve(true);
                  });
              })
            }));
          });

          Promise.all(promises).then(()=>{
            this.chapters = this.reorder(tmp);
            resolve(this.chapters);
          });
          
        }).catch(error => {
          let tmp = List<Chapter>();
          //this.chapters = this.reorder(tmp);
          resolve(tmp);
          console.log(error);
        });
      }).catch((error)=>{
        console.log(error);
      });

    });

    return this._init_call_1;

  }

  private reorder(chaps: any) {
    return chaps.sort((a: any, b: any) => {
      if (a.id < b.id) {
        return -1;
      } else if (a.id > b.id) {
        return 1;
      } else {
        return 0;
      }
    });
  }

}


@Injectable()
export class mainDBService {
  
  public instance: mainDB;
  public _instance_loader:Promise<any>;
  private callOnce: Boolean = false;
  private loadingOnce: Boolean = false;

  constructor(public http: HttpClient) {}
  
  public getInstance():Promise<mainDB> {
    return new Promise((resolve, reject) => {
      if (this.instance === undefined && this.callOnce == false) {
        this.instance = new mainDB(this.http);
        this._instance_loader = this.instance.init();
        this._instance_loader.then(()=>{
            this._loadDefaultData();
            this.callOnce = true;
            resolve(this.instance);
        }).catch((e)=>reject(e));
      } else if (this.instance.loaded == false) {
        //resolve(this.instance);
        this._instance_loader.then(()=>{
          this._loadDefaultData();
          this.callOnce = true;
          resolve(this.instance);
        }).catch((e)=>reject(e));
      } else {
        resolve(this.instance);
      }
    });
  }

  private _loadDefaultData(){
    if (this.loadingOnce == true) return;
    this.loadingOnce = true;
    this.instance.get('settings').then((response: any) => {
        AppDefaultsService.RemoteSettings = response;
        AppDefaultsService.knowledge_colors = response.knowledge_colors;
        this.loadingOnce = false;
    }).catch((error)=>{
      console.log(error);
    });
  }

  public reset(){
    this.instance = undefined
    this.callOnce = false
  }
}


@Injectable()
export class ChaptersDBService {
  static chapters: List<Chapter>;
  data: any = false;

  constructor(private http: HttpClient, private userdbService: UserdbService, private _mainDBService: mainDBService) {}

  private reflectChapterKnowledge(chapter) {
    this.userdbService.getChapterKnowledge(chapter.id)
      .then((k: number) => {
        chapter.knowledge = k;
        chapter.knowledgeColor = this.userdbService.getKnowledgeColor(k);
      })
  }

  public getAllChapters() {
    return new Promise <any> ((resolve, reject) => {
      if (ChaptersDBService.chapters) {
        resolve(ChaptersDBService.chapters);
      } else {
        this._mainDBService.getInstance().then((inst: mainDB) => {
          ChaptersDBService.chapters = inst.chapters;
          resolve(ChaptersDBService.chapters);
        });
      }
    });
  }

  private _allChapters(tmp, result){
    result.chapters.forEach(elem => {
      let ch = new Chapter(elem);
      ch = ch.setCompleteColor('#cccccc');
      ch = ch.setKnowledgeColor('#cccccc');
      tmp = tmp.push(ch);
    });
    ChaptersDBService.chapters = this.reorder(tmp);
    return ChaptersDBService.chapters;
  }

  private reorder(chaps: any) {
    return chaps.sort((a: any, b: any) => {
      if (a.id < b.id) {
        return -1;
      } else if (a.id > b.id) {
        return 1;
      } else {
        return 0;
      }
    });
  }

  public getChapterById(id: number) {
    return new Promise((resolve, reject) => {
      if (ChaptersDBService.chapters){
        resolve(ChaptersDBService.chapters[id]);
      } else {
        this.getAllChapters().then(res => {
          resolve(ChaptersDBService.chapters[id]);
        }).catch(r => console.log(r));
      }
    });
  }

  public reset(){
    this._mainDBService.reset();
    ChaptersDBService.chapters = undefined;
    this.data = false;
  }
}

@Injectable()
export class UnitsDBService {
  data: any = false;
  units: Array < Unit[] > = new Array(); // [Unit[]];
  chapter: number;
  constructor(private http: HttpClient, private userdbService: UserdbService, private _mainDBService: mainDBService) {}


  public getAllUinits(chapter_Id: number) {
    return new Promise <any> ((resolve, reject) => {
      if (this.chapter == chapter_Id && this.units[chapter_Id]) {
        resolve(this.units[chapter_Id]);
      } else {
        const dbName = `chapter_${chapter_Id}`;
        this._mainDBService.getInstance().then((inst: mainDB) => {
          let tmp = List<Unit>();
          inst.get(dbName)
            .then((result: any) => {

              result.units.forEach(elem => {
                let un = new Unit(elem);
                un = un.setCompleteColor('#cccccc');
                un = un.setKnowledgeColor('#cccccc');
                let les = List<Lesson>();
                const lessons: any = un.lessons;
                for (let i = 0; i < lessons.length; i++) {
                  let ls: Lesson = new Lesson(lessons[i]);
                  ls = ls.setKnowledgeColor('#cccccc');
                  les = les.push(ls);
                };
                // console.log(les);
                un = un.setLessons(les);
                tmp = tmp.push(un);
              });

              resolve(tmp);
            }).catch(error => {
              this.http.get(`assets/${dbName}.json?` + Date.now())
                .toPromise().then((result: any) => {

                  result.units.forEach(elem => {
                    let un = new Unit(elem);
                    un = un.setKnowledgeColor('#cccccc');
                    un = un.setCompleteColor('#cccccc');

                    let les = List<Lesson>();
                    const lessons: any = un.lessons;
                    for (let i = 0; i < lessons.length; i++) {
                      let ls: Lesson = new Lesson(lessons[i]);
                      ls = ls.setKnowledgeColor('#cccccc');
                      les = les.push(ls);
                    };
                    un = un.setLessons(les);

                    tmp = tmp.push(un);
                  });

                  resolve(tmp);

                }).catch(r => {
                  console.log(r);
                  resolve(tmp);
                });
            })
        })
      }
    });
  }

  private reflectUnitKnowledge(chapter_Id, unit) {
    const unit_Id = unit.id;
    this.userdbService.getUnitKnowledge(chapter_Id, unit_Id)
      .then((k: number) => {
        unit.knowledge = k;
        unit.knowledgeColor = this.userdbService.getKnowledgeColor(k);
      })
  }

  public getUnitById(chapter_Id: number, id: number) {
    return new Promise((resolve, reject) => {
      this.getAllUinits(chapter_Id).then(res => {
        resolve(this.units[chapter_Id][id]);
      }).catch(r => console.log(r));
    });
  }
}

@Injectable()
export class ChapterListService {
  private static _db;
  private static _dbs: Array<any>;
  private static userDbService;
  private static inReBuilding: boolean;

  private static _chapterExamKnowledge: any;

  public static EVENT_KNOWLEDGE_UPDATED = 'KNOWLEDGE_UPDATED';
  public static EVENT_CHAPTER_EXAM_KNOWLEDGE_UPDATED = 'EVENT_CHAPTER_EXAM_KNOWLEDGE_UPDATED';

  public static events: EventEmitter <any> = new EventEmitter();

  public static instance: ChapterListService;
  public static chapterDB;
  public static unitDB;
  public static common:Common;

  private onInitializing: boolean;
  private initPromis;
  
  private static samePromise:Promise<any>;

  constructor(
    private chapterDB: ChaptersDBService,
    private unitDB: UnitsDBService,
    private http: HttpClient,
    private questionBankDBService: QuestionBankDBService,
    private interactiveDBService: InteractiveDBService,
    private userDbService: UserdbService,
    private logginService: LogginService,
    public _common: Common,
  ) {
    ChapterListService.instance = this;
    ChapterListService.chapterDB = chapterDB;
    ChapterListService.unitDB = unitDB;
    ChapterListService.userDbService = userDbService;
    ChapterListService.common = _common;

    this.logginService.loginEvent.subscribe((data: any) => {
      if (data.action == this.logginService.EVENT_LOGIN) {
      } else if (data.action == this.logginService.EVENT_LOGOUT) {
        //delete ChapterListService._db;
      }
    });

    userDbService.knowledgeEvents.subscribe((data: any) => {
      ChapterListService.reBuildKnowledgeMaps(ChapterListService._db);
    });

    const chaps = _common.get_settings('CHAPTERS');
    if (chaps) ChapterListService._dbs = JSON.parse(chaps);
    else ChapterListService._dbs = [];
  }

  public init() {
    if (!this.onInitializing) {
      this.onInitializing = true;
      this.initPromis = new Promise((resolve, reject) => {
        this.chapterDB.getAllChapters().then((chaps: List<Chapter>) => {
          let i = 1;
          let chapterList = List<Chapter>();
          chaps.forEach(item => {
            this.unitDB.getAllUinits(item.id).then((uns: any) => {
              item = item.setUnits(uns);
              chapterList = chapterList.push(item);
              if (i === chaps.size) {
                ChapterListService._db = chapterList;
                console.log(ChapterListService._db);
                this.onInitializing = false;
                resolve(ChapterListService._db);
              }
              i++;
            }).catch(e => {
              if (i === chaps.size) {
                ChapterListService._db = chapterList;
                console.log(ChapterListService._db);
                this.onInitializing = false;
                resolve(ChapterListService._db);
              }
              i++;
            });
          });
        }).catch(r => {
          // console.log(r);
          this.onInitializing = false;
          reject(false);
        });
      });
    }
    return this.initPromis;
  }

  static getInstance() {
		return ChapterListService.instance;
  }

  static AllChapters() {
    return new Promise((resolve, reject) => {
      const dbname = Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject;
      if (this._dbs[dbname] != undefined){
        this._db = this._dbs[dbname];
        this.common.set_settings('CHAPTERS', JSON.stringify(this._dbs));
        resolve(this._db);
      } else 
        this.chapterDB.getAllChapters().then((r)=>{
          ChapterListService.reBuildKnowledgeMaps(r).then(db=>{
            this._db = this._dbs[dbname] = db;
            resolve(this._db);
          });
        }).catch(() => {
          reject(false);
        });
    });
  }

  static getChapterById(cid) {
    return new Promise<Chapter>((resolve, reject) => {
      const index = this._db.findIndex((c: Chapter) => { return (Number(c.id) === Number(cid)) });
      if (index !== -1) {
        const item: Chapter = this._db.get(index);
        resolve(item);
      } else {
        reject(false);
      }
    });
  }

  static getUnitById(cid, uid) {
    return new Promise<Unit>((resolve, reject) => {
      this.getChapterById(cid).then(chap => {
        const index = chap.units.findIndex((u: Unit) => { return (Number(u.id) === Number(uid)) });
        const item = chap.units.get(index);
        resolve(item);
      }).catch(() => reject(false));
    })
  }

  static getLessonById(cid: number, uid: number, lid: number) {
    return new Promise<Lesson>((resolve, reject) => {
      this.getUnitById(cid, uid).then(un => {
        const index = un.lessons.findIndex((l: Lesson) => { return (Number(l.id) === Number(lid)) });
        const item = un.lessons.get(index);
        resolve (item);
      }).catch(() => reject(false));
    });
  }

  static getChapterExamKnowledge() {
    return new Promise<Lesson>((resolve, reject) => {

      ChapterListService._chapterExamKnowledge = {avarage: 0, map: {}};
      ChapterListService.AllChapters().then((all: List<Chapter>) => {
        let chapExKnowAvg = 0;
        all.forEach(chap => {

          this.userDbService.getChapter_Exam_grade(chap.id).then((r: number) => {
            chapExKnowAvg += r;
            ChapterListService._chapterExamKnowledge.map[chap.id] = r;
            const obj = ChapterListService._chapterExamKnowledge.map;
            if (Object.keys(obj).length == all.size) {
              const cek = Math.round(chapExKnowAvg / all.size);
              ChapterListService._chapterExamKnowledge.avarage = cek;
              resolve(ChapterListService._chapterExamKnowledge);
            }
          });

        });
      });
    });

  }

  static knowledgeBuilder:Promise<any>;
  
  static reBuildKnowledgeMaps(all: List<Chapter>) {

    if (ChapterListService.inReBuilding) { return ChapterListService.knowledgeBuilder; }
    ChapterListService.knowledgeBuilder = new Promise((resolve, reject) => {
      ChapterListService.inReBuilding = true;
      let chapterList: List<Chapter> = List<Chapter>();
      this.userDbService.getKnowledge().then((kmap: any) => {
        const map = kmap.knowledgeMap;
        if (ChapterListService._db && ChapterListService._db.size > 0){
          ChapterListService._db.forEach((chap: Chapter) => {
            let k: any = -1;
            // Chapter knowledge
            if (map[chap.id]) {
              k = map[chap.id].knowledge;
              k = k[k.length - 1];
              if (k !== undefined && k !== null && !isNaN(k)) {
                chap = chap.setKnowledge(k);
                chap = chap.setKnowledgeColor(this.userDbService.getKnowledgeColor(k));

                let allUnitsCompleted = true;
                // unit knowledge
                let unitList: List<Unit> = List<Unit>();
                chap.units.forEach( (unit: Unit) => {
                  let k: any = -1;
                  if (map[chap.id].units && map[chap.id].units[unit.id] && map[chap.id].units[unit.id].knowledge) {
                    k = map[chap.id].units[unit.id].knowledge;
                    k = k[k.length - 1];
                    if (k !== undefined && k !== null && !isNaN(k)) {
                      unit = unit.setKnowledge(k);
                      unit = unit.setKnowledgeColor(this.userDbService.getKnowledgeColor(k));
                      const aus = unit.lessons.filter((l: Lesson) => (l.hide === undefined || l.hide === false)).size;
                      const rus = Common.arrayRealLength(map[chap.id].units[unit.id].lessons);
                      const complete = aus === rus;
                      if (!complete) { allUnitsCompleted = false; }
                      unit = unit.setComplete(complete);
                      unit = unit.setCompleteColor(complete ? unit.knowledgeColor : '#ccc');

                      // Lesson knowledge
                      let lessonList: List<Lesson> = List<Lesson>();
                      unit.lessons.forEach( (lesson: Lesson) => {
                        let k: any = -1;
                        const l = map[chap.id].units[unit.id].lessons;
                        if (l && l[lesson.id] && l[lesson.id].knowledge) {
                          k = map[chap.id].units[unit.id].lessons[lesson.id].knowledge;
                          k = k[k.length - 1];
                        if (k !== undefined && k !== null && !isNaN(k)) {
                            lesson = lesson.setKnowledge(k);
                            lesson = lesson.setKnowledgeColor(this.userDbService.getKnowledgeColor(k));
                          }
                        }
                        lessonList = lessonList.push(lesson);
                      });

                      unit = unit.setLessons(lessonList);
                    }
                  }
                  unitList = unitList.push(unit);
                });

                const ul = Common.arrayRealLength(map[chap.id].units);
                const chapComplete = allUnitsCompleted && chap.units.size === ul;
                chap = chap.setComplete(chapComplete);
                chap = chap.setCompleteColor(chapComplete ? chap.knowledgeColor : '#ccc');

                chap = chap.setUnits(unitList);
              }
            }
            chapterList = chapterList.push(chap);

          });
          ChapterListService._db = chapterList;
        }
        ChapterListService.inReBuilding = false;
        ChapterListService.events.emit(ChapterListService.EVENT_KNOWLEDGE_UPDATED);

        resolve(ChapterListService._db);
      }).catch((error)=>{
        ChapterListService.inReBuilding = false;
        reject(error)
      });
    });
    return ChapterListService.knowledgeBuilder;

  }

  public loadChapterData(){
    return new Promise((resolve, reject)=>{
      const allpromises = [];

      this.questionBankDBService.reset();
      this.interactiveDBService.reset();
      this.chapterDB.reset();
      this.onInitializing = false;

      let promiseChapterList = this.init();
      promiseChapterList.then(val => {
        console.log('promiseChapterList Complete');

        for (let i = 1; i <= 15; i++) {
          const CQBService = new ChapterQuestionBankService(this.http);
          CQBService.initialize(Common.variables.selected_subject + '_chap' + i + '_qb');
          const ccx = CQBService.fetch().then(r => {
            // CQBService.close();
          })
          allpromises.push(ccx);
        }

        Promise.all(allpromises).then(result => {
          resolve(true);
        }).catch(error => {
          reject(error);
        });

      })
      .catch(err => {
        console.log('Loading Error (ChapterList)', err);
        reject(err);
      });      
    });

  }

}

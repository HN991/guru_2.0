import { NgZone, Injectable, EventEmitter
} from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { UserdbService, knowledgeEventData } from './userdb.service';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';
import 'rxjs/add/operator/toPromise'
import { ChapterQuestionBankService, Question } from './chapter-question-bank.service';
import { LogginService } from './loggin.service';
import { List } from 'immutable';
import { Chapter } from '../models/chapter.model';
import { Unit } from '../models/unit.model';
import { Lesson } from '../models/lesson.model';

import { AppDefaultsService } from './app-defaults.service';
import { Common } from './common';
import { environment } from '../../environments/environment.si';

/* export class Chapter {
  id: number;
  _name: string = '';
  icon: string = '';
  poster: string = '';
  objective: string = '';
  summary: string = '';
  knowledge: number = 0;
  knowledgeColor: string = '#cccccc';
  exam: any = '';
  units: Array < any > ;

  get name(){
    //console.log('Get name', this._name);
    return this._name;
  }

  set name(val: string){
    this._name = val;
  }
} 
export class Unit {
  id: number;
  name: string = '';
  color: string = '';
  knowledge: number = 0;
  knowledgeColor: string = '#cccccc';
  lessons: Array < any > ;
}
export class Lesson {
  id: number;
  name: string = '';
  color: string = '';
  exam: Exam[];
  shortnote: number;
  textbook: number;
  marks: number = 0;
  knowledge: number = 0;
  knowledgeColor: string = '#cccccc';
  activity: Activity[];
  content: Content[];
} */
export class Exam {
  id: number;
  name: string = '';
  data: any;
  lessonId: number;
  time: number = 10; //in seconds
  maxgrade: number = 100; //in percentage 100%
  passgrade: number = 80; //in percentage 80%
}
export class Activity {
  id: number;
  name: string = '';
  type: string = '';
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

export class mainDB extends PouchDBService {
  data: any = false;
  private static instance: mainDB;

  constructor() {
    super();
    this.databaseName = environment.lang + "_science";
    this.local = 'assets/db/' + this.databaseName;
    this.dbReadOnly = true;
    this.init();
  }

  public getData() {
    return new Promise < any > ((resolve, reject) => {
      this.database.get("chapters").then((result) => {
        resolve(result);
      }, error => {
        reject(false);
      });
    });
  }

  private static callOnce: Boolean = false;
  // tslint:disable-next-line:member-ordering
  public static getInstance() {
    return new Promise((resolve, reject) => {
      if (mainDB.instance === undefined && this.callOnce == false) {
        mainDB.instance = new mainDB();
        mainDB.instance.get('settings').then((response:any) => {
          AppDefaultsService.RemoteSettings = response;
          AppDefaultsService.knowledge_colors = response.knowledge_colors;
        }).catch(r=>{
          //console.log('data load failed');
        });

        resolve(mainDB.instance);
        this.callOnce = true;
      } else if (mainDB.instance == undefined && this.callOnce) {
        setTimeout(() => {
          this.getInstance().then(inst => {
            resolve(inst);
          });
        }, 100);
      } else {
        resolve(mainDB.instance);
      }
    });
  }
}
 
@Injectable()
export class ChaptersDBService {
  data: any = false;
  static chapters: List<Chapter>;

  constructor(private http: Http, private userdbService: UserdbService) {}
  /* protected map(json: any) {
    let mapto = [];
    json.forEach(element => {
      let o: Chapter = < Chapter > element;
      o.knowledgeColor = '#cccccc';
      mapto[element.id] = o;
      //this.reflectChapterKnowledge(o);

      // Hack for init question dbs
      //let x = new ChapterQuestionBankService("si_science_chap"+o.id+"_qb")            
    });
    return mapto;
  } */

  private reflectChapterKnowledge(chapter) {
    this.userdbService.getChapterKnowledge(chapter.id)
      .then((k: number) => {
        chapter.knowledge = k;
        chapter.knowledgeColor = this.userdbService.getKnowledgeColor(k);
      })
  }

  public getAllChapters() {
    return new Promise < any > ((resolve, reject) => {
      if (ChaptersDBService.chapters) {
        resolve(ChaptersDBService.chapters);
      } else {
        mainDB.getInstance().then((inst: mainDB) => {
          let tmp = List<Chapter>();
          inst.get("chapters")
            .then((result: any) => {

              result.chapters.forEach(elem => {
                let ch = new Chapter(elem);
                ch = ch.setCompleteColor('#cccccc');
                ch = ch.setKnowledgeColor('#cccccc');
                tmp = tmp.push(ch);
              });
              ChaptersDBService.chapters = tmp;

              resolve(ChaptersDBService.chapters);
            }, error => {
              this.http.get('assets/chapters.json?' + Date.now())
                .toPromise().then((result: any) => {

                  result.json().chapters.forEach(elem => {
                    let ch = new Chapter(elem);
                    ch = ch.setCompleteColor('#cccccc');
                    ch = ch.setKnowledgeColor('#cccccc');
                    tmp = tmp.push(ch);
                  });
                  ChaptersDBService.chapters = tmp;
                  
                  resolve(ChaptersDBService.chapters);
                }).catch(r => console.log(r));
            })
        })
      }
    });
  }
  public getChapterById(id: number) {
    return new Promise((resolve, reject) => {
      this.getAllChapters().then(res => {
        resolve(ChaptersDBService.chapters[id]);
      }).catch(r => console.log(r));
    });
  }
}

@Injectable()
export class UnitsDBService {
  data: any = false;
  units: Array < Unit[] > = new Array(); //[Unit[]];
  chapter: number;
  constructor(private http: Http, private userdbService: UserdbService) {}
  /* protected map(json: any) {
    let mapto = [];
    json.forEach(element => {
      let o: Unit = < Unit > element;
      o.knowledgeColor = '#cccccc';
      mapto[element.id] = o;
    });
    return mapto;
  } */

  public getAllUinits(chapter_Id: number) {
    return new Promise <any> ((resolve, reject) => {
      if (this.chapter == chapter_Id && this.units[chapter_Id]) {
        resolve(this.units[chapter_Id]);
      } else {
        let dbName = `chapter_${chapter_Id}`;
        mainDB.getInstance().then((inst: mainDB) => {
          let tmp = List<Unit>();
          inst.get(dbName)
            .then((result: any) => {

              result.units.forEach(elem => {
                let un = new Unit(elem);
                un = un.setCompleteColor('#cccccc');
                un = un.setKnowledgeColor('#cccccc');
                let les = List<Lesson>();
                let lessons: any = un.lessons;
                for (let i = 0; i < lessons.length; i++){
                  let ls:Lesson = new Lesson(lessons[i]);
                  ls = ls.setKnowledgeColor('#cccccc');
                  les = les.push(ls);
                };
                //console.log(les);
                un = un.setLessons(les);
                tmp = tmp.push(un);
              });

              resolve(tmp);
            }).catch(error => {
              this.http.get(`assets/${dbName}.json?` + Date.now())
                .toPromise().then((result: any) => {
                  /* let units = result.json().units;
                  this.units[chapter_Id] = units;
                  this.chapter = chapter_Id;

                  units.forEach(element => {
                    this.reflectUnitKnowledge(chapter_Id, element);
                  });

                  resolve(this.units[chapter_Id]); */

                  result.json().units.forEach(elem => {
                    let un = new Unit(elem);
                    un = un.setKnowledgeColor('#cccccc');
                    un = un.setCompleteColor('#cccccc');              
                    
                    let les = List<Lesson>();
                    let lessons: any = un.lessons;
                    for (let i = 0; i < lessons.length; i++){
                      let ls:Lesson = new Lesson(lessons[i]);
                      ls = ls.setKnowledgeColor('#cccccc');
                      les = les.push(ls);
                    };
                    un = un.setLessons(les);

                    tmp = tmp.push(un);
                  });
    
                  resolve(tmp);

                }).catch(r => console.log(r));
            })
        })
      }
    });
  }

  private reflectUnitKnowledge(chapter_Id, unit) {
    let unit_Id = unit.id;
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

/* @Injectable()
export class LessonsDBService {
  data: any = false;
  lessons: Lesson[];
  unit_lessons: Array < Lesson[] > = new Array < Lesson[] > ();
  chapter: number;
  unit: number;
  constructor(private http: Http,
    private unitsDBService: UnitsDBService,
    private userDB: UserdbService
  ) {}


  public getLessons(chapter_Id: number, unit_Id: number) {
    return new Promise < any > ((resolve, reject) => {
      if (this.unit_lessons[chapter_Id + "." + unit_Id] != undefined) {
        resolve(this.unit_lessons[chapter_Id + "." + unit_Id]);
      } else {
        let tmp = List<Lesson>();
        
        this.unitsDBService.getUnitById(chapter_Id, unit_Id)
          .then((result: any) => {
            result.chapters.forEach(elem => {
              let ls = new Lesson(elem);
              ls = ls.setMarks(0);
              ls = ls.setKnowledge(0);
              ls = ls.setKnowledgeColor('#cccccc');
              tmp = tmp.push(ls);
            });
            
            this.unit_lessons[chapter_Id + "." + unit_Id] = tmp;
            this.chapter = chapter_Id;
            this.unit = unit_Id;

            resolve(this.unit_lessons[chapter_Id + "." + unit_Id]);
          }).catch(r => //console.log(r));
      }
    });
  }

  public getLessonById(chapter_id: number, unit_id: number, id: any) {
    return new Promise((resolve, reject) => {
      this.getLessons(chapter_id, unit_id).then(res => {
        //resolve(this.lessons[id]);
        resolve(res[id]);
      }).catch(r => //console.log(r));
    });
  }
} */

@Injectable()
export class ChapterListService {
  private static _db;
  private static chapterDB;
  private static unitDB;
  private static userDbService;
  private static inReBuilding:boolean;

  private static _chapterExamKnowledge:any;

  public static EVENT_KNOWLEDGE_UPDATED = 'KNOWLEDGE_UPDATED';
  public static EVENT_CHAPTER_EXAM_KNOWLEDGE_UPDATED = 'EVENT_CHAPTER_EXAM_KNOWLEDGE_UPDATED';

  public static events: EventEmitter <any> = new EventEmitter();

  public static instance: ChapterListService;

  constructor(
    private chapterDB: ChaptersDBService,
    private unitDB: UnitsDBService,
    private userDbService: UserdbService
  ) {
    ChapterListService.instance = this;
    ChapterListService.chapterDB = chapterDB;
    ChapterListService.unitDB = unitDB;
    ChapterListService.userDbService = userDbService;
    
    LogginService.loginEvent.subscribe((data: any) => {
      if (data.action == LogginService.EVENT_LOGIN) {
        this.reBuildKnowledgeMaps();
      } else if (data.action == LogginService.EVENT_LOGOUT) {
        delete ChapterListService._db; 
      }
    });

    userDbService.knowledgeEvents.subscribe((data: any) => {
      this.reBuildKnowledgeMaps();
    });
  }

  private onInitializing:boolean;
  public init() {
    if (this.onInitializing) {
      setTimeout(()=>{ return this.init(); }, 100);
    } else {
      this.onInitializing = true;
      return new Promise((resolve, reject) => {
        /* if (ChapterListService._db) {
        resolve(ChapterListService._db);
      } else { */        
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
          //console.log(r);
          this.onInitializing = false;
          reject(false);
        });
      });
    }
  }

  static getInstance() {
		return ChapterListService.instance;
  }

  private knowledgeBuildOnce:boolean;
  public reBuildKnowledgeMaps() {
    /* if (ChapterListService._db === undefined){
      this.reBuildKnowledgeMaps();
      return;
    } */

    ChapterListService.AllChapters().then((all:List<Chapter>)=>{
      if (ChapterListService.inReBuilding) return;

      ChapterListService.inReBuilding = true;

      let chapterList:List<Chapter> = List<Chapter>();
      this.userDbService.getKnowledge().then((kmap:any)=>{
      
        let map = kmap.knowledgeMap;
        ChapterListService._db.forEach((chap: Chapter) => {
          let k:any = -1;
          // Chapter knowledge
          if (map[chap.id]){
            k = map[chap.id].knowledge;
            k = k[k.length-1];
            if (k !== undefined && k !== null && !isNaN(k)){
              chap = chap.setKnowledge(k);
              chap = chap.setKnowledgeColor(this.userDbService.getKnowledgeColor(k));

              let allUnitsCompleted:boolean = true;
              // unit knowledge              
              let unitList:List<Unit> = List<Unit>();
              chap.units.forEach( (unit:Unit) => {
                let k:any = -1;
                if (map[chap.id].units && map[chap.id].units[unit.id] && map[chap.id].units[unit.id].knowledge){
                  k = map[chap.id].units[unit.id].knowledge;
                  k = k[k.length-1];
                  if (k !== undefined && k !== null && !isNaN(k)){
                    unit = unit.setKnowledge(k);
                    unit = unit.setKnowledgeColor(this.userDbService.getKnowledgeColor(k));
                    let aus = unit.lessons.filter((l:Lesson)=> (l.hide === undefined || l.hide === false)).size;
                    let rus = Common.arrayRealLength(map[chap.id].units[unit.id].lessons);
                    let complete = aus === rus;
                    if (!complete) allUnitsCompleted = false;
                    unit = unit.setComplete(complete);
                    unit = unit.setCompleteColor(complete ? unit.knowledgeColor : "#ccc");
                    
                    // Lesson knowledge
                    let lessonList:List<Lesson> = List<Lesson>();
                    unit.lessons.forEach( (lesson:Lesson) => {
                      let k:any = -1;
                      let l = map[chap.id].units[unit.id].lessons;
                      if (l && l[lesson.id] && l[lesson.id].knowledge){
                        k = map[chap.id].units[unit.id].lessons[lesson.id].knowledge;
                        k = k[k.length-1];
                      if (k !== undefined && k !== null && !isNaN(k)){                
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

              let ul = Common.arrayRealLength(map[chap.id].units);
              let chapComplete = allUnitsCompleted && chap.units.size === ul;
              chap = chap.setComplete(chapComplete);
              chap = chap.setCompleteColor(chapComplete ? chap.knowledgeColor : "#ccc");

              chap = chap.setUnits(unitList);
            }
          }
          chapterList = chapterList.push(chap);       
       
        });

        ChapterListService._db = chapterList;
        ChapterListService.inReBuilding = false;

        //setTimeout(() => { 
          ChapterListService.events.emit(ChapterListService.EVENT_KNOWLEDGE_UPDATED);
        //}, 100);
      
      });

    });

    
    /* ChapterListService._db.forEach((chap: Chapter) => {
      // get chapter knowledge
      this.userDbService.getChapterKnowledge(chap.id).then((k: number) => {
        chap = chap.setKnowledge(k);
        chap = chap.setKnowledgeColor(this.userDbService.getKnowledgeColor(k));
      }).catch(r => console.log(r));

      ChapterListService.getChapterById(chap.id).then((chap:Chapter)=>{
        if (chap.units != undefined) {
          chap.units.forEach((unit: Unit) => {
            let uid = unit.id;

            // get unit knowledge
            this.userDbService.getUnitKnowledge(chap.id, uid).then((k: number) => {
              unit = unit.setKnowledge(k);
              unit = unit.setKnowledgeColor(this.userDbService.getKnowledgeColor(k));
            }).catch(r => console.log(r));

            unit.lessons.forEach((les: Lesson) => {
              let lid = les.id;
              let key: string = 'lesson_exam_' + chap.id + "_" + uid + "_" + lid;
              this.userDbService.get(key).then((res: any) => {
                les = les.setMarks(Math.ceil(res.marks * 100 / res.max_mark));
                les = les.setKnowledge(res.knowledge);
                les = les.setKnowledgeColor(this.userDbService.getKnowledgeColor(res.knowledge));
              }).catch(err => {
                ////console.log(`No data found for ${key}`);
              });
            });

          });
        }
      });
    }); */
  }

  static AllChapters() {
    return new Promise((resolve, reject) => {
			setTimeout(()=>{
				if(this._db === undefined){
					this.AllChapters().then(r=> {
						resolve(r);					
					})
				} else {
					resolve(this._db);
				}
			}, 100)
		});
  }

  static getChapterById(cid) {
    return new Promise<Chapter>((resolve, reject) => {
      const index = this._db.findIndex((c: Chapter) => { return (Number(c.id) === Number(cid)) });
      if (index !== -1) {
        let item:Chapter = this._db.get(index);
        resolve(item);
      } else 
        reject(false);
      
      /* this.unitDB.getAllUinits(cid).then((uns: any) => {
        item = item.setUnits(uns);
      }).catch(r => {
        //console.log(r);
        reject(false);
      }); */
    });
  }

  static getUnitById(cid, uid) {
    return new Promise<Unit>((resolve, reject) => {
      this.getChapterById(cid).then(chap => {
        let index = chap.units.findIndex((u: Unit) => { return (Number(u.id) === Number(uid)) });
        let item = chap.units.get(index);
        resolve(item);
      }).catch(()=>reject(false));
    })
  }

  static getLessonById(cid: number, uid: number, lid: number) {
    return new Promise<Lesson>((resolve, reject) => {
      this.getUnitById(cid, uid).then(un => {
        let index = un.lessons.findIndex((l: Lesson) => { return (Number(l.id) === Number(lid)) });
        let item = un.lessons.get(index);
        resolve (item);
      }).catch(()=>reject(false));
    });
  }

  static getChapterExamKnowledge(){
    //return ChapterListService._chapterExamKnowledge;
    return new Promise<Lesson>((resolve, reject) => {

      /* if (ChapterListService._chapterExamKnowledge !== undefined){
        resolve(ChapterListService._chapterExamKnowledge);
        return;
      } */

      ChapterListService._chapterExamKnowledge = {avarage:0, map:{}};
      ChapterListService.AllChapters().then((all:List<Chapter>)=>{
        let chapExKnowAvg = 0;
        all.forEach(chap => {

          this.userDbService.getChapter_Exam_grade(chap.id).then((r:number)=>{
            chapExKnowAvg += r;
            ChapterListService._chapterExamKnowledge.map[chap.id] = r;
            let obj = ChapterListService._chapterExamKnowledge.map;
            if (Object.keys(obj).length == all.size){
              let cek = Math.round(chapExKnowAvg/all.size);
              ChapterListService._chapterExamKnowledge.avarage = cek;
              resolve(ChapterListService._chapterExamKnowledge);
            }
          });

        });
      });
    });
    
  }
}

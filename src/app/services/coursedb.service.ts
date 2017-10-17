import { NgZone, Injectable, EventEmitter } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { UserdbService, knowladgeEventData } from './userdb.service';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';
import 'rxjs/add/operator/toPromise'
import { ChapterQuestionBankService, Question } from './chapter-question-bank.service';
import { LogginService } from './loggin.service';

export class Chapter{
    id:number;
    name:string = '';
    icon:string = '';
    poster:string = '';
    objective:string = '';
    summary:string = '';
    knowladge:number = 0;
    knowladgeColor:string = '#cccccc';
    exam:any = '';
    units:Array<any>;
}
export class Unit{
    id:number;
    name:string = '';
    color:string = '';
    knowladge:number = 0;
    knowladgeColor:string = '#cccccc';
    lessons:Array<any>;
}
export class Lesson{
    id:number;
    name:string = '';
    color:string = '';
    exam:Exam[];
    shortnote:number;
    textbook:number;
    marks:number = 0;
    knowladge:number = 0;
    knowladgeColor:string = '#cccccc';
    activity:Activity[];
    content:Content[];
}
export class Exam{
    id:number;
    name:string = '';
    data:any;
    lessonId:number;
    time:number = 10;       //in seconds
    maxgrade:number = 100;  //in percentage 100%
    passgrade:number = 80;  //in percentage 80%
}
export class Activity{
    id:number;
    name:string = '';
    type:string = '';
    data:any;
    lessonId:number;
}
export class Content{
}
export class Textbook{
    id:number;
    url:string;
}
export class Shortnote{
    id:number;
    url:string;
}

export class mainDB extends PouchDBService {
    data: any = false;
    
    constructor() {
        super();
        this.databaseName = "stb_science";
        this.init();
    }

    public getData(){
        return new Promise<any>((resolve, reject) => {
            this.database.get("chapters").then((result) => {
                resolve(result);
            }, error => {
                reject(false);
            });
        });
    }
}

@Injectable()
export class ChaptersDBService extends mainDB {
    data: any = false;
    static chapters:Chapter[];
    constructor(private http: Http){ super(); }
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Chapter = <Chapter>element;
            o.knowladgeColor = '#cccccc';
            mapto[element.id]=o;
            //this.reflectChapterKnowladge(o);
            
            // Hack for init question dbs
            //let x = new ChapterQuestionBankService("stb_science_chap"+o.id+"_qb")            
        });
        return mapto;
    }
    
    private reflectChapterKnowladge(chapter){
        UserdbService.getChapterKnowladge(chapter.id)
        .then((k:number)=>{
            chapter.knowladge = k;
            chapter.knowladgeColor = UserdbService.getKnowladgeColor(k);
        })
    }

    public getAllChapters(){
        return new Promise<any>((resolve, reject) => {
            if (ChaptersDBService.chapters){
                resolve(ChaptersDBService.chapters);
            } else {
                this.database.get("chapters")
                .then( (result:any) =>{
                    ChaptersDBService.chapters = this.map(result.chapters);
                    resolve(ChaptersDBService.chapters);
                }, error => {
                    this.http.get('assets/chapters.json?' + Date.now())
                    .toPromise().then((result:any) => {
                        ChaptersDBService.chapters = this.map(result.json().chapters);
                        resolve(ChaptersDBService.chapters);
                    });
                })
            }
        });
    }
    public getChapterById(id: number){
        return new Promise((resolve, reject) => {
            this.getAllChapters().then(res => {
                resolve(ChaptersDBService.chapters[id]);
            });
        });
    }
}

@Injectable()
export class UnitsDBService extends mainDB {
    data: any = false;
    units: Array<Unit[]> = new Array(); //[Unit[]];
    chapter: number;
    constructor(private http: Http){ super(); }
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Unit = <Unit>element;
            o.knowladgeColor = '#cccccc';
            mapto[element.id]=o;
        });
        return mapto;
    }

    public getAllUinits(chapter_Id: number){
        return new Promise<any>((resolve, reject) => {
            if (this.chapter == chapter_Id && this.units[chapter_Id]){
                resolve(this.units[chapter_Id]);
            } else {
                let dbName = `chapter_${chapter_Id}`;
                this.database.get(dbName)
                .then( (result: any) =>{
                    let units = this.map(result.units);
                    this.units[chapter_Id] = units;
                    this.chapter = chapter_Id;

                    /* units.forEach(element => {
                        this.reflectUnitKnowladge(chapter_Id, element);
                    }); */

                    resolve(units);
                }).catch(error => {
                    this.http.get(`assets/${dbName}.json?` + Date.now())
                    .toPromise().then((result: any) => {
                        let units = this.map(result.json().units);
                        this.units[chapter_Id] = units;
                        this.chapter = chapter_Id;

                        units.forEach(element => {
                            this.reflectUnitKnowladge(chapter_Id, element);
                        });
                        
                        resolve(this.units[chapter_Id]);
                    });
                })
            }
        });        
    }

    private reflectUnitKnowladge(chapter_Id, unit){
        let unit_Id = unit.id;
        UserdbService.getUnitKnowladge(chapter_Id, unit_Id)
        .then((k:number)=>{
            unit.knowladge = k;
            unit.knowladgeColor = UserdbService.getKnowladgeColor(k);
        })
    }

    public getUnitById(chapter_Id: number, id: number){
        return new Promise((resolve, reject) => {
            this.getAllUinits(chapter_Id).then(res => {
                resolve(this.units[chapter_Id][id]);
            });
        });
    }
}

@Injectable()
export class LessonsDBService extends mainDB {
    data: any = false;
    lessons:Lesson[];
    unit_lessons:Array<Lesson[]> = new Array<Lesson[]>();
    chapter: number;
    unit: number;
    private userDB: UserdbService;
    constructor(private http: Http, 
        private unitsDBService: UnitsDBService
    ){ 
        super(); 
        UserdbService.getInstance().then((inst:UserdbService)=>{
            this.userDB = inst;
        });

       /*  UserdbService.knowladgeEvents.subscribe((result:knowladgeEventData)=>{
            let lesson = this.unit_lessons[result.chapter+"."+result.unit]
            lesson[result.lesson].knowladge = result.lknow;
            lesson[result.lesson].knowladgeColor = UserdbService.getKnowladgeColor(result.lknow);
        }); */
    }
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Lesson = <Lesson>element;
            o.marks = 0;
            o.knowladge = 0;
            o.knowladgeColor = '#cccccc';
            mapto[element.id]=o;
        });
        return mapto;
    }

    public getLessons(chapter_Id: number, unit_Id: number){
        return new Promise<any>((resolve, reject) => {
            if (this.unit_lessons[chapter_Id+"."+unit_Id] != undefined){
                resolve(this.unit_lessons[chapter_Id+"."+unit_Id]);
            } else {
                this.unitsDBService.getUnitById(chapter_Id, unit_Id)
                .then((result:any) =>{
                    this.unit_lessons[chapter_Id+"."+unit_Id] = this.map(result.lessons);
                    this.chapter = chapter_Id;
                    this.unit = unit_Id;
                    
                    /* this.unit_lessons[chapter_Id+"."+unit_Id].forEach((l:Lesson) => {
                        // Update exam marks
                        let key:string = 'lesson_exam_'+chapter_Id+"_"+unit_Id+"_"+l.id;
                        this.userDB.get(key).then((res:any)=>{
                            l.marks = res.marks;
                        })

                        // Get exam knowladge progress
                        UserdbService.getLessonKnowladge(chapter_Id, unit_Id, l.id)
                        .then((k:number)=>{
                            l.knowladge = k;
                            l.knowladgeColor = UserdbService.getKnowladgeColor(k);
                        })
                    }); */

                    resolve(this.unit_lessons[chapter_Id+"."+unit_Id]);
                })
            }
        });
    }

    public getLessonById(chapter_id: number, unit_id: number, id: any){
        return new Promise((resolve, reject) => {
            this.getLessons(chapter_id, unit_id).then(res => {
                //resolve(this.lessons[id]);
                resolve(res[id]);
            });
        });   
    }
}

@Injectable()
export class TextbookDBService extends mainDB {
    data: any = false;
    textbook:Textbook[];
    constructor(private http: Http){ super(); }
    
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Textbook = <Textbook>element;
            mapto[element.id]=o;
        });
        return mapto;
    }
    public getTextbook(){
        return new Promise<any>((resolve, reject) => {
            this.database.get("textbook")
            .then( (result:any) =>{
                this.textbook = this.map(result.textbook);
                resolve(this.textbook);
            }, error => {
                this.http.get('assets/textbook.json?' + Date.now())
                .toPromise().then((result:any) => {      
                    this.textbook = this.map(result.json().textbook);
                    resolve(this.textbook);
                });
            })
        });
    }

    public getTextbookById(id: any){
        return new Promise((resolve, reject) => {
            this.getTextbook().then(res => {
                this.textbook.forEach(element => {
                    if (element.id == id) resolve(element);
                });
            });
        });
    }


}

@Injectable()
export class ShortnoteDBService extends mainDB {
    data: any = false;
    shortnote:Shortnote[];
    constructor(private http: Http){ super(); }

    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Shortnote = <Shortnote>element;
            mapto[element.id]=o;
        });
        return mapto;
    }
    public getShortNotes(){
        return new Promise<any>((resolve, reject) => {
            this.database.get("shortnote")
            .then( (result:any) =>{
                this.shortnote = this.map(result.shortnote);
                resolve(this.shortnote);
            }, error => {
                this.http.get('assets/shortnote.json?' + Date.now())
                .toPromise().then((result:any) => {      
                    this.shortnote = this.map(result.json().shortnote);
                    resolve(this.shortnote);
                });
            })
        });
    }

    public getShortNoteById(id: any){
        return new Promise((resolve, reject) => {
            this.getShortNotes().then(res => {
                this.shortnote.forEach(element => {
                    if (element.id == id) resolve(element);
                });
            });
        });
    }
}

@Injectable()
export class ChapterListService{
    private static _db;
    private static chapterDB:ChaptersDBService;
    private static unitDB:UnitsDBService;
    private static lessonDB:LessonsDBService;
    private static instance:ChapterListService;

    public static events:EventEmitter<any> = new EventEmitter();

    constructor(
        private chapterDB:ChaptersDBService,
        private unitDB:UnitsDBService,
        private lessonDB:LessonsDBService
    ) {
        if (ChapterListService.instance != undefined) return;
        ChapterListService.chapterDB = this.chapterDB;
        ChapterListService.unitDB = this.unitDB;
        ChapterListService.lessonDB = this.lessonDB;
        ChapterListService.instance = this;
    
        chapterDB.getAllChapters().then((chapters:Chapter[])=>{
            ChapterListService._db = chapters;
            ChapterListService._db.forEach((chap:Chapter) => {
                unitDB.getAllUinits(chap.id).then((units:Unit[])=>{
                    units.forEach((unit:Unit)=>{
                        if (ChapterListService._db[chap.id].units == undefined) ChapterListService._db[chap.id].units = [];
                        ChapterListService._db[chap.id].units[unit.id] = unit;
                        unit.lessons.forEach((les:any)=>{
                            les.knowladgeColor = UserdbService.getKnowladgeColor(-1);
                        });
                    });
                });
            });
            ChapterListService.events.emit(true);
        });

        LogginService.loginEvent.subscribe((data:any)=>{
            ChapterListService.reBuildKnowladgeMaps();
        });

        UserdbService.knowladgeEvents.subscribe((data:any)=>{
            ChapterListService.reBuildKnowladgeMaps();
        });
    }

    private static reBuildKnowladgeMaps(){
        UserdbService.getInstance().then((inst:UserdbService)=>{
            ChapterListService._db.forEach((chap:Chapter) => {

                // get chapter knowladge
                UserdbService.getChapterKnowladge(chap.id).then((k:number)=>{
                    chap.knowladge = k;
                    chap.knowladgeColor = UserdbService.getKnowladgeColor(k);
                });

                if (ChapterListService._db[chap.id].units != undefined){
                    ChapterListService._db[chap.id].units.forEach((unit:Unit)=>{
                        let uid = unit.id;
                        
                        // get unit knowladge
                        UserdbService.getUnitKnowladge(chap.id, uid).then((k:number)=>{
                            unit.knowladge = k;
                            unit.knowladgeColor = UserdbService.getKnowladgeColor(k);
                        });

                        unit.lessons.forEach((les:Lesson)=>{
                            let lid = les.id;
                            let key:string = 'lesson_exam_'+chap.id+"_"+uid+"_"+lid;
                            inst.get(key).then((res:any)=>{
                                les.marks = Math.ceil(res.marks*100/res.max_mark);
                                les.knowladge = res.knowladge;
                                les.knowladgeColor = UserdbService.getKnowladgeColor(res.knowladge);
                            }).catch(err=>{
                                console.log(`No data found for ${key}`);
                            });
                        });

                    });
                }
            });
        });
    }

    static get AllChapters(){
        return this._db;
    }

    static getChapterById(cid): Chapter{
        return this._db[cid];
    }

    static getUnitById(cid, uid): Unit{
        return this._db[cid].units[uid]
    }

    static getLessonById(cid:number, uid:number, lid:number): Lesson{
        return this._db[cid].units[uid].lessons[lid-1]
    }
}
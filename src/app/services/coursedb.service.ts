import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { UserdbService } from './userdb.service';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';
import 'rxjs/add/operator/toPromise'

export class Chapter{
    id:number;
    name:string = '';
    icon:string = '';
    poster:string = '';
    objective:string = '';
    summary:string = '';
    knowladge:number = 0;
    exam:any = '';
    units:Array<number>;
}
export class Unit{
    id:number;
    name:string = '';
    color:string = '';
    knowladge:number = 0;
    lessons:Array<number>;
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
    chapters:Chapter[];
    constructor(private http: Http){ super(); }
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Chapter = <Chapter>element;
            mapto[element.id]=o;
        });
        return mapto;
    }
    public getAllChapters(){
        return new Promise<any>((resolve, reject) => {
            if (this.chapters){
                resolve(this.chapters);
            } else {
                this.database.get("chapters")
                .then( (result:any) =>{
                    this.chapters = this.map(result.chapters);
                    resolve(this.chapters);
                }, error => {
                    this.http.get('assets/chapters.json?' + Date.now())
                    .toPromise().then((result:any) => {
                        this.chapters = this.map(result.json().chapters);
                        resolve(this.chapters);
                    });
                })
            }
        });
    }
    public getChapterById(id: number){
        return new Promise((resolve, reject) => {
            this.getAllChapters().then(res => {
                resolve(this.chapters[id]);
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
                    resolve(units);
                }).catch(error => {
                    this.http.get(`assets/${dbName}.json?` + Date.now())
                    .toPromise().then((result: any) => {
                        let units = this.map(result.json().units);
                        this.units[chapter_Id] = units;
                        this.chapter = chapter_Id;
                        resolve(this.units[chapter_Id]);
                    });
                })
            }
        });        
    }

    /* public getUnits(ids:Array<number>){
        return new Promise((resolve, reject) => {
            this.getAllUinits().then(res => {
                let o = [];
                ids.forEach(element => {
                    o[element] = this.units[element];
                });
                resolve(o);
            });
        });
    } */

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
    }
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Lesson = <Lesson>element;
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
                    
                    // Get exam knowladge progress
                    this.unit_lessons[chapter_Id+"."+unit_Id].forEach(l => {
                        let key:string = 'lesson_exam_'+chapter_Id+"_"+unit_Id+"_"+l.id;
                        this.userDB.get(key).then((res:any)=>{
                            l.knowladge = res.knowladge;
                        }).catch(()=>{
                        });
                    });

                    resolve(this.unit_lessons[chapter_Id+"."+unit_Id]);
                })
            }
        });
    }

    public getLessonById(chapter_id: number, unit_id: number, id: any){
        return new Promise((resolve, reject) => {
            this.getLessons(chapter_id, unit_id).then(res => {
                resolve(this.lessons[id]);
            });
        });   
    }
}

@Injectable()
export class TextbookDBService extends mainDB {
    data: any = false;
    textbook:Textbook[];
    constructor(private http: Http){ super(); }
    /* public getTextbook(){
        return new Promise<any>((resolve, reject) => {
            this.getData().then( (result:any) => {
                resolve(result.textbook);
            }, error => {
                this.http.get('assets/textbook.json?' + Date.now())
                .toPromise()
                .then(response => {
                    this.data = response.json();
                    resolve(this.data.textbook);
                });
            })
        });        
    } */
    /* public getTextBookById(id: any){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: { "textbook.id": {"$eq":[Number(id)]} }
            }).then(function (result) {
                resolve(result.docs);
            }).catch(function (err) {
                resolve(err);
            });
        });
    } */
    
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
        /* return new Promise((resolve, reject) => {
            this.database.find({
                selector: { "textbook.id": {"$eq":[Number(id)]} }
            }).then(function (result) {
                resolve(result.docs);
            }).catch(function (err) {
                this.textbook.forEach(element => {
                    if (element.id == id) resolve(element);
                });
            });
        }); */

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
export class DBCache{
    constructor(
        private chapterDB:ChaptersDBService,
        private unitDB:UnitsDBService,
        private lessonDB:LessonsDBService
    ){
        chapterDB.getAllChapters().then((chapters:Chapter[])=>{
            chapters.forEach((chap:Chapter) => {
                chap.units.forEach(element => {
                    
                });
            });
        })
    }
}
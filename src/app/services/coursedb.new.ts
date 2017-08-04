import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';
import * as PouchDB from 'pouchdb';

export class Chapter{
    id:number;
    name:string = '';
    icon:string = '';
    poster:string = '';
    objective:string = '';
    summary:string = '';
    units:Unit[];
}

export class Unit{
    id:number;
    name:string = '';
    color:string = '';
    lessons:Lesson[];
}

export class Lesson{
    id:number;
    name:string = '';
    color:string = '';
    exam:Exam[];
    shortnote:number;
    textbook:number;
    activity:Activity[];
    content:Content[];
}

export class Exam{
    id:number;
    name:string = '';
    data:any;
    lessonId:number;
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


export class mainDB extends PouchDBService {
    data: any = false;
    
    constructor(private zone: NgZone, private http: Http) {
        super(zone);
        this.databaseName = "stb_science";
        this.init();
    }

    public getData(){
        return new Promise<any>((resolve, reject) => {
            this.database.get("maindb_2").then((result) => {
                this.data = result;
                resolve(result);
            }, error => {
                if (this.data != false) {
                    resolve(this.data);
                } else {
                    this.http.get('assets/chapters.json?' + Date.now()).toPromise().then(response => {
                        this.data = response.json();
                        resolve(this.data);
                    });
                }
                console.log(error);
            });
        });
    }
}

export class chaptersDB extends mainDB {
    data: any = false;
    chapters:Chapter[];
    constructor(private zone1: NgZone, private http1: Http){ super(zone1, http1); }
    public getAllChapters(){
        return new Promise<any>((resolve, reject) => {
            this.getData().then( (result:any) =>{
                result.chapters.forEach(element => {
                   this.chapters[element.id] = element; 
                });
                resolve(result.chapters);
            })
        });        
    }
    public getChapterById(id: any){
        return new Promise((resolve, reject) => {
            resolve(this.chapters);
        });
    }
}

export class unitsDB extends mainDB {
    data: any = false;
    units:Unit[];
    constructor(private zone1: NgZone, private http1: Http){ super(zone1, http1); }
    public getAllUinits(){
        return new Promise<any>((resolve, reject) => {
            this.getData().then( (result:any) =>{
                result.units.forEach(element => {
                   this.units[element.id] = element; 
                });
                resolve(result.units);
            })
        });        
    }
    public getUnitById(id: any){
        return new Promise((resolve, reject) => {
            resolve(this.units);
        });
    }
}

export class lessonsDB extends mainDB {
    data: any = false;
    lessons:Unit[];
    constructor(private zone1: NgZone, private http1: Http){ super(zone1, http1); }
    public getAllLessons(){
        return new Promise<any>((resolve, reject) => {
            this.getData().then( (result:any) =>{
                result.lessons.forEach(element => {
                   this.lessons[element.id] = element; 
                });
                resolve(result.lessons);
            })
        });        
    }
    public getLessonById(id: any){
        return new Promise((resolve, reject) => {
            resolve(this.lessons);
        });
    }
}

@Injectable()
export class CourseDBService extends chaptersDB{
    data: any = false;

    chapters:Chapter[] = [];

    constructor(private zone2: NgZone, private http2: Http){ super(zone2, http2); }

    private mapData(result:any){
        result.chapters.forEach(element => {
            let chap        = new Chapter();
            chap.id         = element.id;
            chap.name       = element.name;
            chap.icon       = element.icon;
            chap.poster     = element.poster;
            chap.objective  = element.objective;
            chap.summary    = element.summary;
            
            let units:Unit[] = [];
            element.units.forEach(u => {
                let unit    = new Unit();
                unit.id     = u.id;
                unit.name   = u.name;
                unit.color  = u.color;


                let lessons:Lesson[] = [];
                u.lessons.forEach(l => {
                    let lesson = new Lesson();
                    lesson.id           = l.id;
                    lesson.name         = l.name;
                    lesson.color        = l.color;
                    lesson.activity     = l.activity;
                    lesson.exam         = l.exam;
                    lesson.shortnote    = l.shortnote;
                    lesson.textbook     = l.textbook;
                    lesson.content      = l.content;

                    lessons[l.id] = lesson;
                });

                unit.lessons = lessons;
                units[u.id] = unit;
            });
            chap.units = units;

            this.chapters[chap.id] = chap;
        });
    }

    public getTextbook(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.textbook);
            });
        });
    }

    /* public getTextBookById(chapterId: any, unitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, unitId, lessonId).then((data: any) => {
                //data.forEach((element:any) => {
                    //if (Object(element) == "textbook")
                    resolve(Object(data).textbook);
                //});
            });
        });
    } */

    public getShortNotes(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.shortnote);
            });
        });
    }

    /* public getShortNoteForLesson(chapterId: any, unitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, unitId, lessonId).then((data: any) => {
                resolve(Object(data).shortnote);
            });
        });
    } */

}

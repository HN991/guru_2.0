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
    units:Array<number>;
}
export class Unit{
    id:number;
    name:string = '';
    color:string = '';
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
            this.database.get("chapters")
            .then( (result:any) =>{
                this.chapters = this.map(result.chapters);
                resolve(this.chapters);
            }, error => {
                this.http.get('assets/chapters.json?' + Date.now())
                .toPromise().then((result:any) => {
                    this.chapters = this.map(result.chapters);
                    resolve(this.chapters);
                });
            })
        });
    }
    /* public getChapterById(id: any){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: {
                    "chapters" : {
                        "id": {
                            "$eq":id
                        }, 
                    }
                }
            }).then(function (result) {
                resolve(result.docs);
            }).catch(function (err) {
                resolve(err);
            });
        });
    } */
    public getChapterById(id: any){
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
    units:Unit[];
    constructor(private http: Http){ super(); }
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Unit = <Unit>element;
            mapto[element.id]=o;
        });
        return mapto;
    }
    public getAllUinits(){
        return new Promise<any>((resolve, reject) => {
            this.database.get("units")
            .then( (result:any) =>{
                this.units = this.map(result.units);
                resolve(this.units);
            }, error => {
                this.http.get('assets/units.json?' + Date.now())
                .toPromise().then((result:any) => {
                    this.units = this.map(result.units);
                    resolve(this.units);
                });
            })
        });        
    }
    public getUnits(ids:Array<number>){
        return new Promise((resolve, reject) => {
            this.getAllUinits().then(res => {
                let o = [];
                ids.forEach(element => {
                    o[element] = this.units[element];
                });
                resolve(o);
            });
        });
    }
    /* public getUnitById(id: any){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: { "units.id": {"$eq":[Number(id)]} }
            }).then(function (result) {
                resolve(result.docs);
            }).catch(function (err) {
                resolve(err);
            });
        });
    } */
    public getUnitById(id: any){
        return new Promise((resolve, reject) => {
            this.getAllUinits().then(res => {
                resolve(this.units[id]);
            });
        });
    }
}

@Injectable()
export class LessonsDBService extends mainDB {
    data: any = false;
    lessons:Lesson[];
    constructor(private http: Http){ super(); }
    protected map(json:any){
        let mapto = [];
        json.forEach(element => {
            let o:Lesson = <Lesson>element;
            mapto[element.id]=o;
        });
        return mapto;
    }
    public getAllLessons(){
        return new Promise<any>((resolve, reject) => {
            this.database.get("lessons")
            .then( (result:any) =>{
                this.lessons = this.map(result.lessons);
                resolve(this.lessons);
            }, error => {
                this.http.get('assets/lessons.json?' + Date.now())
                .toPromise().then((result:any) => {      
                    this.lessons = this.map(result.lessons);
                    resolve(this.lessons);
                });
            })
        });
    }
    /* public getLessonById(id: any){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: { "lesson.id": {"$eq":[Number(id)]} }
            }).then(function (result) {
                resolve(result.docs);
            }).catch(function (err) {
                resolve(err);
            });
        });
    } */
    public getLessons(ids:Array<number>){
        return new Promise((resolve, reject) => {
            this.getAllLessons().then(res => {
                let o = [];
                ids.forEach(element => {
                    o[element] = this.lessons[element];
                });
                resolve(o);
            });
        });
    }
    public getLessonById(id: any){
        return new Promise((resolve, reject) => {
            this.getAllLessons().then(res => {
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
                    this.textbook = this.map(result.textbook);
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
                    this.shortnote = this.map(result.shortnote);
                    resolve(this.shortnote);
                });
            })
        });
    }

    public getShortNoteById(id: any){
        /* return new Promise((resolve, reject) => {
            this.database.find({
                selector: { "shortnote.id": {"$eq":[Number(id)]} }
            }).then(function (result) {
                resolve(result.docs);
            }).catch(function (err) {
                this.shortnote.forEach(element => {
                    if (element.id == id) resolve(element);
                });
            });
        }); */
        return new Promise((resolve, reject) => {
            this.getShortNotes().then(res => {
                this.shortnote.forEach(element => {
                    if (element.id == id) resolve(element);
                });
            });
        });
    }

/*     public getShortNotes(){
        return new Promise<any>((resolve, reject) => {
            this.getData().then( (result:any) => {
                resolve(result.shortnote);
            }, error => {
                this.http.get('assets/shortnote.json?' + Date.now()).toPromise().then(response => {
                    this.data = response.json();
                    resolve(this.data.shortnote);
                });
            })
        });        
    }
    public getShortNoteById(id: any){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: { "shortnote.id": {"$eq":[Number(id)]} }
            }).then(function (result) {
                resolve(result.docs);
            }).catch(function (err) {
                resolve(err);
            });
        });
    } */
}
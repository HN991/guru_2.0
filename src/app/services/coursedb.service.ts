import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';

@Injectable()
export class CourseDBService extends PouchDBService {
    data: any = false;
    constructor(
        private zone: NgZone,
        private http: Http
    ) {
        super(zone);
        this.databaseName = "stb_science";
        this.init();
    }
    public find(_chapter, _unit, _lesson, _slide){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: {
                    chapter: Number(_chapter),
                    unit: Number(_unit),
                    lesson: Number(_lesson),
                    slide: Number(_slide),
                    type: 'question',
                    }
            }).then(function (result) {
                resolve(result);
            // yo, a result
            }).catch(function (err) {
            // ouch, an error
                resolve(err);
            });
        });
    }
    private getData(){
        return new Promise<any>((resolve, reject) => {
            this.database.get("maindb").then((result) => {
                resolve(result);
            }, error => {
                // If connection or other error try local data for now
                if (this.data != false) {
                    resolve(this.data);
                } else {
                    this.http.get('assets/db.json?' + Date.now()).toPromise().then(response => {
                        this.data = response.json();
                        resolve(this.data);
                    });
                }
                console.log(error);
            });
        });
    }

    public getAllChapters(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.chapters);
            });
        });
    }

    public getChapterById(id: any){
        return new Promise((resolve, reject) => {
            this.getAllChapters().then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == id) resolve(element);
                });
            });
        });
    }


    public getAllUinits(chapterId: any){
        return new Promise((resolve, reject) => {
            this.getChapterById(chapterId).then((data: any) => {
                resolve(data.units);
            });
        });
    }

    public getUnitById(chapterId: any, UnitId: any){
        return new Promise((resolve, reject) => {
            this.getAllUinits(chapterId).then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == UnitId) resolve(element);
                });
            });
        });
    }


    public getAllLessons(chapterId: any, UnitId: any){
        return new Promise((resolve, reject) => {
            this.getUnitById(chapterId, UnitId).then((data: any) => {
                resolve(data.lessons);
            });
        });
    }

    public getLessonById(chapterId: any, UnitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getAllLessons(chapterId, UnitId).then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == lessonId) resolve(element);
                });
            });
        });
    }





    public getTextbook(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.textbook);
            });
        });
    }

    public getTextBookById(chapterId: any, UnitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, UnitId, lessonId).then((data: any) => {
                //data.forEach((element:any) => {
                    //if (Object(element) == "textbook")
                    resolve(Object(data).textbook);
                //});
            });
        });
    }


    public getShortNotes(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.shortnote);
            });
        });
    }

    public getShortNoteForLesson(chapterId: any, UnitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, UnitId, lessonId).then((data: any) => {
                resolve(Object(data).shortnote);
            });
        });
    }



}

import {Injectable} from '@angular/core';
import { Headers, Http } from '@angular/http';
import 'rxjs';

@Injectable()
export class DB {
    data: any = false;
    constructor(private http: Http) {
        this.getData();
    }

    getData(){
        return new Promise((resolve, reject) => {
            //Temp DB module
            if (this.data != false) {
                resolve(this.data);
            } else {
                this.http.get('assets/db.json?' + Date.now()).toPromise().then(response => {
                    this.data = response.json();
                    resolve(this.data);
                });
            }
        });
    }

    getAllChapters(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.chapters);
            });
        });
    }

    getChapterById(id: any){
        return new Promise((resolve, reject) => {
            this.getAllChapters().then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == id) resolve(element);
                });
            });
        });
    }


    getAllUinits(chapterId: any){
        return new Promise((resolve, reject) => {
            this.getChapterById(chapterId).then((data: any) => {
                resolve(data.units);
            });
        });
    }

    getUnitById(chapterId: any, UnitId: any){
        return new Promise((resolve, reject) => {
            this.getAllUinits(chapterId).then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == UnitId) resolve(element);
                });
            });
        });
    }


    getAllLessons(chapterId: any, UnitId: any){
        return new Promise((resolve, reject) => {
            this.getUnitById(chapterId, UnitId).then((data: any) => {
                resolve(data.lessons);
            });
        });
    }

    getLessonById(chapterId: any, UnitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getAllLessons(chapterId, UnitId).then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == lessonId) resolve(element);
                });
            });
        });
    }





    

    getTextbook(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.textbook);
            });
        });
    }

    getTextBookById(chapterId: any, UnitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, UnitId, lessonId).then((data: any) => {
                //data.forEach((element:any) => {
                    //if (Object(element) == "textbook")
                    resolve(Object(data).textbook);
                //});
            });
        });
    }


    getShortNotes(){
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.shortnote);
            });
        });
    }

    getShortNoteForLesson(chapterId: any, UnitId: any, lessonId: any){
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, UnitId, lessonId).then((data: any) => {
                resolve(Object(data).shortnote);
            });
        });
    }


}
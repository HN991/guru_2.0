import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import 'rxjs';

@Injectable()
export class DB {
    data: any = false;
    constructor(private http: HttpClient) {
        this.getData();
    }

    getData() {
        return new Promise((resolve, reject) => {
            // Temp DB module
            if (this.data != false) {
                resolve(this.data);
            } else {
                this.http.get('assets/db.json?' + Date.now()).toPromise().then((response:any) => {
                    this.data = response.json();
                    resolve(this.data);
                }).catch(r => console.log(r));
            }
        });
    }

    getAllChapters() {
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.chapters);
            }).catch(r => console.log(r));
        });
    }

    getChapterById(id: any) {
        return new Promise((resolve, reject) => {
            this.getAllChapters().then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == id) { resolve(element); }
                });
            }).catch(r => console.log(r));
        });
    }


    getAllUinits(chapterId: any) {
        return new Promise((resolve, reject) => {
            this.getChapterById(chapterId).then((data: any) => {
                resolve(data.units);
            }).catch(r => console.log(r));
        });
    }

    getUnitById(chapterId: any, UnitId: any) {
        return new Promise((resolve, reject) => {
            this.getAllUinits(chapterId).then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == UnitId) { resolve(element); }
                });
            }).catch(r => console.log(r));
        });
    }


    getAllLessons(chapterId: any, UnitId: any) {
        return new Promise((resolve, reject) => {
            this.getUnitById(chapterId, UnitId).then((data: any) => {
                resolve(data.lessons);
            }).catch(r => console.log(r));
        });
    }

    getLessonById(chapterId: any, UnitId: any, lessonId: any) {
        return new Promise((resolve, reject) => {
            this.getAllLessons(chapterId, UnitId).then((data: any) => {
                data.forEach((element: any) => {
                    if (Object(element).id == lessonId) { resolve(element); }
                });
            }).catch(r => console.log(r));
        });
    }







    getTextbook() {
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.textbook);
            }).catch(r => console.log(r));
        });
    }

    getTextbookById(chapterId: any, UnitId: any, lessonId: any) {
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, UnitId, lessonId).then((data: any) => {
                // data.forEach((element:any) => {
                    // if (Object(element) == "textbook")
                    resolve(Object(data).textbook);
                // });
            }).catch(r => console.log(r));
        });
    }


    getShortNotes() {
        return new Promise((resolve, reject) => {
            this.getData().then((data: any) => {
                resolve(data.shortnote);
            }).catch(r => console.log(r));
        });
    }

    getShortNoteForLesson(chapterId: any, UnitId: any, lessonId: any) {
        return new Promise((resolve, reject) => {
            this.getLessonById(chapterId, UnitId, lessonId).then((data: any) => {
                resolve(Object(data).shortnote);
            }).catch(r => console.log(r));
        });
    }


}

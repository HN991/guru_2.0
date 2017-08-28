import { NgZone, Injectable, Input } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';

export class Question{
  id          : number;
  unit        : Array<number>;
  lesson      : Array<number>;
  qtype       : string;
  type        : string;
  isCorrect   : boolean;
  title       : string;
  answers     : Array<string>;
  multiple    : boolean;
  lock        : boolean;
  pattern     : Array<any>;
  correct     : Array<number>;
  userAnswer  : Array<number> = [];
  isAnswered  : boolean;
}

@Injectable()
export class ChapterQuestionBankService extends PouchDBService {

  private data: any = false;
  
  constructor(dbname:string) {
    super();
    this.databaseName = dbname;
    this.init();
  }

  private getData(){
    return new Promise<any>((resolve, reject) => {
        this.database.get(this.databaseName).then((result) => {
            resolve(result);
        }, error => {
          console.log(error);
        });
    });
  }

  public getAllQuestions(){
    return this.fetch();
  }

  public getQuestions(unit:number, lesson:number){
    let ret:Question[] = [];
    return new Promise((resolve, reject) => {
      this.findMineQuestions(unit, lesson).then((result:any) =>{
        ret = <Question[]>result.docs;
        this.findMyQuestions(unit, lesson).then((result2:any) =>{
          ret = ret.concat(<Question[]>result2.docs);
          resolve(ret);
        })
      })
    });
  }

  private findMineQuestions(unit:number, lesson:number){
    return new Promise((resolve, reject) => {
        this.database.find({
            selector: {
              unit: {"$in":[Number(unit)]},
              lesson: {"$eq":[Number(unit+"."+lesson)]},
            }
        }).then(function (result) {
            resolve(result);
        }).catch(function (err) {
            resolve(err);
        });
    });
  }
  
  private findMyQuestions(unit:number, lesson:number){
    return new Promise((resolve, reject) => {
      this.database.find({
          selector: {
            unit: {"$in":[Number(unit)]},
            lesson: {"$in":[Number(unit+"."+lesson)], "$ne":[Number(unit+"."+lesson)]},
          }
      }).then(function (result) {
          resolve(result);
      }).catch(function (err) {
          resolve(err);
      });
    });
  }    

}

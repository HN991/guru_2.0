import { Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Common } from './common';

export class Question {
  _id: string;
  id: number;
  unit: Array<number>;
  lesson: Array<number>;
  qtype: string;
  type: string;
  isCorrect: boolean;
  title: string;
  answers: Array<string>;
  multiple: boolean;
  lock: boolean;
  pattern: Array<any>;
  correct: Array<number>;
  userAnswer: Array<number>;
  isAnswered: boolean;
  adaptive_weight: number;
  adaptive_days: number;
  timestarted: number;
  timespent: number;
  reviewMode: boolean;
  showAnswer: boolean;
  chapter: number;
  complexity: number;
}

@Injectable()
export class ChapterQuestionBankService extends PouchDBService {
  private data: any = false;
  private _allQuizes: Array<any> = [];
  private keys: Array<any> = [];
  private vals: Array<any> = [];

  constructor(public http: HttpClient) {
    super(http);
  }

  public initialize(dbname: string) {
    this.databaseName = Common.variables.selected_grade + '_' + environment.lang + '_' + dbname;
    this.dbReadOnly = true;
    this.local = 'assets/db/' + Common.variables.selected_grade + "/" + this.databaseName;
    this.init();
  }

  private getData() {
    return new Promise<any>((resolve, reject) => {
        this.database.get(this.databaseName).then((result) => {
            resolve(result);
        }, error => {
          console.log(error);
        });
    });
  }

  public getAllQuestions(filter: Array<number>) {
    const units: Array<any> = [];
    for (const f in filter) {
      units.push(f);
    }
    return new Promise((resolve, reject) => {
      this.database.find({
          selector: {
            unit: {'$in': units}
          }
      })
      .then((result: any) => {
        resolve(<Question[]>result.docs);
      }).catch((err) => {
        reject(err);
      });
    });


    /* return new Promise((resolve, reject) => {
      if (filter == undefined){
        resolve(this.fetch());
      } else {
        let quizes:Array<any> = [];
        let keys:Array<any> = [];
        let limits:Array<any> = [];
        let vals:Array<any> = [];
        for(let key in filter){
          keys.push(key);
          limits.push(filter[key]);
          vals.push([]);
        };

        let data = this.fetch().then((r:any)=>{
          for (let j=0; j< r.rows.length; j++){
            let element = r.rows[j]
            for (let i=0; i< keys.length; i++){
              if (element.doc.unit.indexOf(keys[i]) && Number(limits[i]) < vals[i].length) vals[i].push(element.doc);
            };
          };
          resolve(vals);
        });
      }
    }); */
  }

  public _getAllQuestions(filter: any) {
    return new Promise((resolve, reject) => {
      if (filter == undefined) {
        resolve(this.fetch());
      } else {
        this._allQuizes = [];
        this.keys = [];
        this.vals = [];
        const i = 0;
        for (const key in filter) {
          this.keys.push(key);
          this.vals.push(filter[key]);
        };
        this.getUnitQuestions(i)
        .then(r => {
          resolve(this._allQuizes);
        }).catch(e => {
          console.log(e);
        });
      }
    });
  }

  private getUnitQuestions(id: number) {
    const unit: number = this.keys[id];
    const limit: number = this.vals[id];
    return new Promise((resolve, reject) => {
      this.database.find({
          selector: {
            unit: {'$in': [unit]},
          },
          limit: limit
      }).then((result) => {
        // this._allQuizes.concat(result.docs);
        result.docs.forEach(element => {
          this._allQuizes.push(element);
        });
        // resolve(result);
        id++;
        if (id < this.keys.length) { this.getUnitQuestions(id); } else { resolve(this._allQuizes); }
      }).catch((err) => {
        id++;
        if (id < this.keys.length) { this.getUnitQuestions(id); } else { resolve(this._allQuizes); }
        // resolve(err);
      });
    });
  }

  public getQuestions(unit: number, lesson: number) {
    let ret: Question[] = [];
    return new Promise((resolve, reject) => {
      this.findMineQuestions(unit, lesson).then((result: any) => {
        ret = <Question[]>result.docs;
        this.findMyQuestions(unit, lesson).then((result2: any) => {
          ret = ret.concat(<Question[]>result2.docs);
          resolve(ret);
        }).catch(r => {
          resolve(ret);
        })
      })
    });
  }

  private findMineQuestions(unit: number, lesson: number) {
    return new Promise((resolve, reject) => {
        this.database.find({
            selector: {
              unit: {'$in': [unit]},
              lesson: {'$eq': [unit + '.' + lesson]},
            }
        })
        .then((result) => {
          resolve(result);
        }).catch((err) => {
          reject(err);
        });
    });
  }

  private findMyQuestions(unit: number, lesson: number) {
    return new Promise((resolve, reject) => {
      this.database.find({
          selector: {
            unit: {'$in': [unit]},
            lesson: {'$in': [unit + '.' + lesson], '$ne': [unit + '.' + lesson]},
          }
      }).then((result) => {
        resolve(result);
      }).catch((err) => {
        reject(err);
      });
    });
  }

}

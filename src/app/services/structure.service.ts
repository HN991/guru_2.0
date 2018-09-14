import { Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';
import { environment } from '../../environments/environment';


export class Chapter{
  id:number;
  name:string = '';
  icon:string = '';
  poster:string = '';
  objective:string = '';
  summary:string = '';
  knowledge:number = 0;
  knowledgeColor:string = '#cccccc';
  exam:any = '';
  units:Array<any>;
}

@Injectable()
export class StructureService extends PouchDBService {

  private chapters;


  constructor(private http: Http) {
    super();
    this.databaseName = environment.grade + "_" + environment.lang + '_' + environment.subject;
    this.local = 'assets/db/' + this.databaseName;
    this.dbReadOnly = true;
  }

  public init(){
      const initPromise = super.init();
      return new Promise((resolve, reject) => {
        initPromise.then(result => {
            if (result === true) {
                this.getAllChapters()
                .then(chapters => {
                    resolve(true);
                })
                .catch(error => {
                    reject(false);
                });
            }else {
                reject(false);
            }
        })
        .catch(error => {
            reject(false);
        });
      });
  }


  public getAllChapters() {
    return new Promise<any>((resolve, reject) => {
        if (this.chapters !== undefined) {
            resolve(this.chapters);
        } else {
            this.get('chapters')
            .then((result:any) => {
                this.chapters = result.chapters as Chapter[];
                this.chapters.array.forEach((chapter: Chapter) => {
                    
                });
                resolve(this.chapters);
            }, error => {
                this.http.get('assets/chapters.json?' + Date.now())
                .toPromise().then((result:any) => {
                    this.chapters = result.json().chapters as Chapter[]; 
                    resolve(this.chapters);
                }).catch(r => console.log(r));
            })
        }
    });
}

}

import { Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Common } from './common';


export class Chapter {
  id: number;
  name = '';
  icon = '';
  poster = '';
  objective = '';
  summary = '';
  knowledge = 0;
  knowledgeColor = '#cccccc';
  exam: any = '';
  units: Array<any>;
  free: boolean = false;
}

@Injectable()
export class StructureService extends PouchDBService {

  private chapters;

  constructor(public http: HttpClient) {
    super(http);
    this.databaseName = Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject;
    this.local = 'assets/db/' + Common.variables.selected_grade + "/" + this.databaseName;
    this.dbReadOnly = true;
  }

  public init() {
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
            } else {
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
            .then((result: any) => {
                this.chapters = result.chapters as Chapter[];
                this.chapters.array.forEach((chapter: Chapter) => {

                });
                resolve(this.chapters);
            }).catch((error) => {
                this.http.get('assets/chapters.json?' + Date.now())
                .toPromise().then((result: any) => {
                    this.chapters = result.chapters as Chapter[];
                    resolve(this.chapters);
                }).catch(r => console.log(r));
            })
        }
    });
}

}

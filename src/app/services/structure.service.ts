import { Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { Headers, Http } from '@angular/http';


export class Chapter{
  id:number;
  name:string = '';
  icon:string = '';
  poster:string = '';
  objective:string = '';
  summary:string = '';
  knowladge:number = 0;
  knowladgeColor:string = '#cccccc';
  exam:any = '';
  units:Array<any>;
}

@Injectable()
export class StructureService extends PouchDBService {

  private chapters;

  constructor(private http: Http) { 
    super();
    this.databaseName = 'stb_science';
    this.init();
  }


  public getAllChapters(){
    return new Promise<any>((resolve, reject) => {
        if (this.chapters !== undefined){
            resolve(this.chapters);
        } else {
            this.get('chapters')
            .then((result:any) => {
                this.chapters = result.chapters as Chapter[];
                resolve(this.chapters);
            }, error => {
                this.http.get('assets/chapters.json?' + Date.now())
                .toPromise().then((result:any) => {
                    this.chapters = result.json().chapters as Chapter[]; 
                    resolve(this.chapters);
                }).catch(r=>console.log(r));
            })
        }
    });
}

}

import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';
import { LogginService, User } from './user.service';

@Injectable()
export class UserdbService extends PouchDBService {
  private userid = 1;
  private static instance:UserdbService;

  constructor(username:string) {
    super();
    this.databaseName = username;
    this.init();
  }

  static getInstance(){
    return new Promise((resolve, reject) => {      
      if (this.instance == undefined){
        LogginService.getUser().then((user:User)=>{
          this.instance = new UserdbService(user.userName);    
          resolve(this.instance);
        });
      } else {
        resolve(this.instance);
      }
    });
  }

  public getalltags(){
        return new Promise((resolve, reject) => {
            this.database.find({
                selector: {type: 'tags'}
            }).then(function (result) {
                resolve(result);
            }).catch(function (err) {
                resolve(err);
            });
        });
    }
}

import { Injectable , EventEmitter} from '@angular/core';

@Injectable()
export class StudenttextbookDBService {
  // private isInstantiated: boolean;
  // private databaseName: any;
  // private database: any;
  // private listener: EventEmitter<any> = new EventEmitter();
  public static studentTextBook$: EventEmitter<any> = new EventEmitter();

  public constructor() {
    // UserdbService.getInstance().then((inst:UserdbService)=> StudenttextbookDBService.userDB = inst );
  }

  /*private createIndex(){
    this.database.createIndex({
        index: {
            fields: ['chapter','units','lesson','data']
        }
    }).then(function (result) {
    // yo, a result
    }).catch(function (err) {
    // ouch, an error
    });
  }*/

  /*public find(id){
    return new Promise((resolve, reject) => {
        StudenttextbookDBService.userDB.find({
            selector: {_id: id}
        }).then(function (result) {
            resolve(result);
        // yo, a result
        }).catch(function (err) {
        // ouch, an error
            resolve(err);
        });
    });
  }*/
}

import { Injectable, EventEmitter } from '@angular/core';
import { UserdbService }       from '../../../services/userdb.service';
import { MdDialog, MdDialogRef } from '@angular/material';
import { TagsAddComponent } from './tags-add-dialog/tags-add/tags-add.component';

export class Tags {
  name: string;
  url: any;
  constructor(_name: string, _url: any){
    this.name = _name;
    this.url = _url;
  };
}

@Injectable()
export class TagsService {
  private static tags: Tags[];
  private static alltags:any =[]
  tmpData: any = false;
  tmpName: string = null;

  onColorChange:EventEmitter<string> = new EventEmitter();
  event:EventEmitter<string> = new EventEmitter();
  private userDB: UserdbService;

  constructor(public dialog: MdDialog) {
    UserdbService.getInstance().then((inst:UserdbService)=>{
      this.userDB = inst;
      
      TagsService.getAllTags();
    });
  }

  setColor(color){
    this.onColorChange.emit(color);
  }

  trigger(ev){
    this.event.emit(ev);
  }

static getAllTags(){
    return new Promise((resolve, reject) => {
    //  if (TagsService.tags  != undefined && TagsService.tags.length > 0){
       // resolve(TagsService.tags);
     // } else {
        UserdbService.getInstance().then((inst:UserdbService) =>{
          inst.getalltags().then((result:any) => {
          TagsService.alltags = result.docs;
          resolve(TagsService.alltags);
        }, error => {
          console.log(error);
          TagsService.alltags =[];
          resolve([]);
        });
        })
        
     // }
    });
  }

  // public getAllTags(){
  //   return new Promise((resolve, reject) => {
  //     if (this.tags){
  //       resolve(this.tags);
  //     } else {
  //       this.userDB.get('tags').then((result:any) => {
  //         this.tags = result.data;
  //         resolve(this.tags);
  //       }, error => {
  //         console.log(error);
  //         resolve([]);
  //       });
  //     }
  //   });
  // }
public getTag(index){
    return new Promise((resolve, reject) => {
      this.userDB.get(index).then((result:any) => {
          TagsService.tags=result.link;
            resolve(result);
       
      })
      .catch(ec => {
          TagsService.tags =[];
          resolve(ec);
      })
    });
  }

  // public getTags(index){
  //   return new Promise((resolve, reject) => {
  //     TagsService.getAllTags().then((result:any) => {
  //       if (result.length > 0){
  //         TagsService.tags=result[index];
  //           resolve(result[index]);
  //       }else{
  //        TagsService.tags =[];
  //         resolve(TagsService.tags);
  //       }
  //     });
  //   });
  // }

  private append(name: string, link: any){
  }

  public setData(data: any, slidename: string = ''){
    this.tmpData = data;
    this.tmpName = slidename;
  }

  public add(){
    if (!this.tmpData || this.tmpName == null){
      console.log(`No data or name found ${JSON.stringify(this.tmpData)}  ${this.tmpName}`);
      return;
    }
    const dialogRef = this.dialog.open(TagsAddComponent);
    dialogRef.componentInstance.defaultValue = this.tmpName;
    let ds = dialogRef.afterClosed().subscribe(val => {
      console.log(val);
      console.log(this.tmpData);
      if (val) {
          this.getTag(val.value).then((result:any) =>{
              if(result._id==val.value){
                TagsService.tags.push(new Tags(this.tmpName, this.tmpData));
                this.userDB.put(result._id, {type:"tags",color :val.color,link: TagsService.tags});
              }else{
                TagsService.tags.push(new Tags(this.tmpName, this.tmpData));
                this.userDB.put(val.value, {type:"tags",color :val.color,link: TagsService.tags});
              }
          })
       // TagsService.tags.push(new Tags(this.tmpName, this.tmpData));
        //this.userDB.put(val, {link: TagsService.tags});
      }
      ds.unsubscribe();
    });
  }

  public remove(selecttagindex,index){
    let selecttag=TagsService.alltags[selecttagindex];
    selecttag.link.splice(index, 1);
    this.userDB.put(selecttag._id, {type:"tags",color :selecttag.color,link: selecttag.link});
  }

  public clear(){
    this.userDB.put('tags', {data: []});
  }

}

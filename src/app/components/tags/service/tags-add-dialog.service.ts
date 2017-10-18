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
  public ADDTAGS: EventEmitter<any> = new EventEmitter();

  onColorChange:EventEmitter<string> = new EventEmitter();
  event:EventEmitter<string> = new EventEmitter();
  private userDB: UserdbService;

  constructor(public dialog: MdDialog) {
    UserdbService.getInstance().then((inst:UserdbService)=>{
      this.userDB = inst;
      
      TagsService.getAllTags();
    }).catch(r=>console.log(r));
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
          }).catch(r=>console.log(r));
        }).catch(r=>console.log(r));
        
     // }
    });
  }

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
    TagsService.getAllTags().then((val:any)=>{
      dialogRef.componentInstance.defaultValue = this.tmpName;
      dialogRef.componentInstance.tags = val;
      let ds = dialogRef.afterClosed().subscribe(val => {
        if (val) {
            this.getTag(val.value).then((result:any) =>{
                if(result._id==val.value){
                  TagsService.tags.push(new Tags(this.tmpName, this.tmpData));
                  this.userDB.put(result._id, {type:"tags",color :val.color,link: TagsService.tags});
                  this.ADDTAGS.emit("addtag");
              }else{
                  TagsService.tags.push(new Tags(this.tmpName, this.tmpData));
                  this.userDB.put(val.value, {type:"tags",color :val.color,link: TagsService.tags});
                  this.ADDTAGS.emit("addtag");
                }
            }).catch(r=>console.log(r));
        }
        ds.unsubscribe();
      });
    }).catch(r=>console.log(r));
  }

  public remove(selecttagindex,index){
    let selecttag=TagsService.alltags[selecttagindex];
    selecttag.link.splice(index, 1);
    this.userDB.put(selecttag._id, {type:"tags",color :selecttag.color,link: selecttag.link});
   TagsService.alltags[selecttagindex].link=selecttag.link;
  }

  public removetag(index){    
    this.userDB.remove(index).then(data =>{
        this.ADDTAGS.emit("removetag");
    }).catch(ex =>{
        this.ADDTAGS.emit("removetag");
    });
  }
  public clear(){
    this.userDB.put('tags', {data: []});
  }

}

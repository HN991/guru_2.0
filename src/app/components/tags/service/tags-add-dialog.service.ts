import { Injectable, EventEmitter } from '@angular/core';
import { UserdbService }       from '../../../services/userdb.service';
import { MatDialog } from '@angular/material';
import { TagsAddComponent } from './tags-add-dialog/tags-add/tags-add.component';
import { UserService } from 'src/app/services/user.service';
import { WebreqService } from 'src/app/services/webreq.service';


export class Tag {
  name: string;
  color: string;
  items: any = [];

  constructor(_name:string, _color: string) {
    this.name = _name;
    this.color = _color;
  };

  addTagItem(item:TagItem){
    this.items.push(item);
    return this.items;
  }

  removeTagItem(index){
    this.items.splice(index,1);
    return this.items;
  }
}

export class TagItem {
  name: string;
  url: any;
  chapter: number;

  constructor(_name: string, _url: any, _chapter: number) {
    this.name = _name;
    this.chapter = _chapter;
    this.url = _url;
  };
}

@Injectable()
export class TagsService {
  //private static tags: Tag[];
  
  private allTags: Array<any> = [] 

  tmpData: any = false;
  tmpName: string = null;
  chapter: number;

  public ADDTAGS_EVENT: EventEmitter<any> = new EventEmitter();
  onChange: EventEmitter<string> = new EventEmitter();
  onColorChange: EventEmitter<string> = new EventEmitter();
  event: EventEmitter<string> = new EventEmitter();

  constructor(public dialog: MatDialog, 
    private userDB: UserdbService,
    private webReq: WebreqService,
    private userService: UserService,
    ) {
      this.getAllTags();
  }

  public getAllTags() {
    return new Promise((resolve, reject)=>{
      this.allTags = [];
      this.webReq.get_user_settings('TAGS', 'TAGS').then((tags:any)=>{
        if (tags.status && tags.data[0]){
          let ts = JSON.parse(tags.data[0].value);
          ts.forEach(element => {
            if (element !== null) this.allTags.push(element);
          });
        }
        resolve(this.allTags);
      }).catch(()=>{
        resolve(this.allTags);
      });
    });
  }

  public getTag(index):Tag {
    return this.allTags[index]
  }

  public setData(data: any, slidename: string = '', chapter: number = null) {
    this.tmpData = data;
    this.tmpName = slidename;
    this.chapter = chapter;
  }

  public addTag() {
    return new Promise((resolve, reject)=>{
      if (!this.tmpData && this.tmpName == null) {
        console.log(`No this.tmpData or name found ${JSON.stringify(this.tmpData)}  ${this.tmpName}`);
        reject('Need this.tmpData and slide name.');
      }

      const dialogRef = this.dialog.open(TagsAddComponent);
        dialogRef.componentInstance.defaultValue = this.tmpName;
        dialogRef.componentInstance.tags = this.allTags;

        const ds = dialogRef.afterClosed().subscribe(val => {
          if (val) {
            let tagItem = new TagItem(this.tmpName, this.tmpData, this.chapter);

            let tag:Tag;
            let oldTag:Tag = this.getTag(val.id);
            if (oldTag) 
              tag = oldTag;
            else 
              tag = new Tag(val.value, val.color);

            tag.addTagItem(tagItem);
            this.allTags[val.id] = tag;
            this.saveTags().then(()=>{
              this.ADDTAGS_EVENT.emit('addtag');
            })

          }
          resolve(true);
          ds.unsubscribe();
        });
        
    });
  }

  private saveTags(){
    return new Promise((resolve, reject)=>{
      this.webReq.set_user_settings('TAGS', 'TAGS', JSON.stringify(this.allTags)).then((result: any) => {
        resolve(true);
      }).catch(r => {
        console.log(r);
        reject(r);
      });
    });
  }

  public removeItem(selecttagindex, index) {
    const tag:Tag = this.getTag(selecttagindex);
    if (tag){
      tag.removeTagItem(index);
      this.saveTags();
    }
  }

  public removeTag(index) {
    const tag = this.getTag(index);
    if (tag){
      this.allTags.splice(index, 1);
      this.saveTags().then(()=>{
        this.ADDTAGS_EVENT.emit('removetag');
      });
    }
  }

  public clear() {
    this.allTags = [];
    this.saveTags();
  }

}

import { Injectable, EventEmitter } from '@angular/core';
import { UserdbService }       from '../../../services/userdb.service';
import { MdDialog, MdDialogRef } from '@angular/material';
import { TagsAddComponent } from './tags-add-dialog/tags-add/tags-add.component';

export class tags {
  name: string;
  data: any;
  constructor(_name: string, _data: any){
    this.name = _name;
    this.data = _data;
  };
}

@Injectable()
export class TagsService {
  tags: tags[];

  tmpData: any = false;
  tmpName: string = null;

  onColorChange:EventEmitter<string> = new EventEmitter();
  event:EventEmitter<string> = new EventEmitter();
  private userDB: UserdbService;

  constructor(public dialog: MdDialog) {
    UserdbService.getInstance().then((inst:UserdbService)=>{
      this.userDB = inst;
      this.getAllTags();
    });
  }

  setColor(color){
    this.onColorChange.emit(color);
  }

  trigger(ev){
    this.event.emit(ev);
  }

  public getAllTags(){
    return new Promise((resolve, reject) => {
      if (this.tags){
        resolve(this.tags);
      } else {
        this.userDB.get('tags').then((result:any) => {
          this.tags = result.data;
          resolve(this.tags);
        }, error => {
          console.log(error);
          resolve([]);
        });
      }
    });
  }

  public getTags(index: number){
    return new Promise((resolve, reject) => {
      this.getAllTags().then((result: tags[]) => {
        if (result.length > index)
          resolve(result[index]);
        else
          resolve(false);
      });
    });
  }

  private append(name: string, link: any){
  }

  public setData(data: any, defaultName: string = ''){
    this.tmpData = data;
    this.tmpName = defaultName;
  }

  public add(){
    if (!this.tmpData || this.tmpName == null){
      console.log(`No data or name found ${JSON.stringify(this.tmpData)}  ${this.tmpName}`);
      return;
    }
    const dialogRef = this.dialog.open(TagsAddComponent);
    dialogRef.componentInstance.defaultValue = this.tmpName;
    let ds = dialogRef.afterClosed().subscribe(val => {
      if (val) {
        this.tags.push(new tags(val, this.tmpData));
        this.userDB.put('tags', {data: this.tags});
      }
      ds.unsubscribe();
    });
  }

  public remove(index){
    this.tags.splice(index, 1);
    this.userDB.put('tags', {data: this.tags});
  }

  public clear(){
    this.userDB.put('tags', {data: []});
  }

}

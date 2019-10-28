import { Injectable, EventEmitter } from '@angular/core';
import { UserdbService }       from '../../../services/userdb.service';
import { MatDialog } from '@angular/material';
import { TagsAddComponent } from './tags-add-dialog/tags-add/tags-add.component';


export class Tags {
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
  private static tags: Tags[];
  public static alltags: any = []
  tmpData: any = false;
  tmpName: string = null;
  chapter: number;
  public ADDTAGS: EventEmitter<any> = new EventEmitter();

  onChange: EventEmitter<string> = new EventEmitter();
  onColorChange: EventEmitter<string> = new EventEmitter();
  event: EventEmitter<string> = new EventEmitter();

  constructor(public dialog: MatDialog, private userDB: UserdbService) {
    if (userDB.isLoaded) {
      this.getAllTags();
    } else {
      userDB.loadedEvent.subscribe(e => {
        this.getAllTags();
      })
    }

  }

  setColor(color) {
    this.onColorChange.emit(color);
  }

  trigger(ev) {
    this.event.emit(ev);
  }

 getAllTags() {
    return new Promise((resolve, reject) => {
        resolve([]);
        this.userDB.getalltags().then((result: any) => {
          TagsService.alltags = result.docs;
          this.onChange.emit(TagsService.alltags);
          resolve(TagsService.alltags);
        }, error => {
          console.log(error);
          TagsService.alltags = [];
          this.onChange.emit(TagsService.alltags);
          resolve([]);
        }).catch(r => console.log(r));
    });
  }

public getTag(index) {
    return new Promise((resolve, reject) => {
      this.userDB.get(index).then((result: any) => {
          TagsService.tags = result.link;
            resolve(result);
      })
      .catch(ec => {
          TagsService.tags = [];
          resolve(ec);
      })
    });
  }



  private append(name: string, link: any) {
  }

  public setData(data: any, slidename: string = '', chapter: number = null) {
    this.tmpData = data;
    this.tmpName = slidename;
    this.chapter = chapter;
  }

  public add(ret:Function = undefined) {
    if (!this.tmpData || this.tmpName == null) {
      console.log(`No data or name found ${JSON.stringify(this.tmpData)}  ${this.tmpName}`);
      return;
    }
    const dialogRef = this.dialog.open(TagsAddComponent);
      dialogRef.componentInstance.defaultValue = this.tmpName;
      dialogRef.componentInstance.tags = TagsService.alltags;
      const ds = dialogRef.afterClosed().subscribe(val => {
        if (val) {
            this.getTag(val.value).then((result: any) => {
              if (result._id == val.value) {
                  TagsService.tags.push(new Tags(this.tmpName, this.tmpData, this.chapter));
                  this.userDB.put(result._id, {type: 'tags', color : val.color, link: TagsService.tags});
                  this.ADDTAGS.emit('addtag');
              } else {
                  TagsService.tags.push(new Tags(this.tmpName, this.tmpData, this.chapter));
                  this.userDB.put(val.value, {type: 'tags', color : val.color, link: TagsService.tags});
                  this.ADDTAGS.emit('addtag');
              }
              this.getAllTags();
            }).catch(r => console.log(r));
        }
        if (ret) ret(val);
        ds.unsubscribe();
      });
  }

  public remove(selecttagindex, index) {
    const selecttag = TagsService.alltags[selecttagindex];
    selecttag.link.splice(index, 1);
    this.userDB.put(selecttag._id, {type: 'tags', color : selecttag.color, link: selecttag.link});
   TagsService.alltags[selecttagindex].link = selecttag.link;
  }

  public removetag(index) {
    this.userDB.remove(index).then(data => {
        this.ADDTAGS.emit('removetag');
        this.getAllTags();
    }).catch(ex => {
        this.ADDTAGS.emit('removetag');
        this.getAllTags();
    });
  }
  public clear() {
    this.userDB.put('tags', {data: []});
  }

}

import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {MdDialog, MdDialogRef, MdInputModule, MdSelect} from '@angular/material';
//import {TagsService} from "../../tags-add-dialog.service";
import {UserdbService} from '../../../../../services/userdb.service';
import { MessageService } from '../../../../../services/message.service';

@Component({
  selector: 'app-tags-add', 
  templateUrl: './tags-add.component.html', 
  styleUrls: ['./tags-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagsAddComponent implements OnInit {
  private userDB : UserdbService;
  //private tagsService: TagsService;
  public defaultValue = '';
  color = '#FE0405';
  tags;
  colorPalette = [
    '#FE0405',
    '#FF8003',
    '#FCB100',
    '#26B450',
    '#0AAFFF',
    '#FF00FF'
  ];
  colorindex : number;
  @ViewChild('colorselect', {static: false})colorSelect : MdSelect;
  @ViewChild('tagname', {static: false})tagname : any;

  constructor(
    public dialogRef : MdDialogRef < TagsAddComponent >,
    public messageService: MessageService
  ) {}

  ngOnInit() {
    /* TagsService.getAllTags().then((val:any)=>{
     this.tags=val;
  }); */
  }

  remove(e) {}

  selectTag(sTag, sColor) {
    let a : any = this.tagname //document.getElementById('tagname')
    a.nativeElement.value = sTag;
    this.color = sColor;
    this.addtag();
  }
  addtag() {
    this.dialogRef
      .close({"value": this.tagname.nativeElement.value, "color": this.color});
  }
  setcolor(color, i) {
    this.color = color;
    this.colorindex = i;
  }

  // save(clear = false){   this.userDB.put("", {type:"tag", link: []}); }
}
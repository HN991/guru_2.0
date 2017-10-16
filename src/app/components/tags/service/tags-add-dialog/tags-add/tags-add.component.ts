import { Component, OnInit, ViewChild } from '@angular/core';
import {MdDialog, MdDialogRef, MdInputModule, MdSelect} from '@angular/material';
//import {TagsService} from "../../tags-add-dialog.service";
import { UserdbService }                  from '../../../../../services/userdb.service';

@Component({
  selector: 'app-tags-add',
  templateUrl: './tags-add.component.html',
  styleUrls: ['./tags-add.component.scss']
})
export class TagsAddComponent implements OnInit {
  private userDB: UserdbService;
  //private tagsService: TagsService;
  public defaultValue = '';
  color='#FE0405';
  tags;
  colorPalette = [
    '#FE0405',
    '#FF8003',
    '#FCB100',
    '#26B450',
    '#0AAFFF',
    '#FF00FF'
  ];
colorindex:number;
  @ViewChild('colorselect') colorSelect: MdSelect;
  @ViewChild('tagname') tagname: HTMLInputElement;

  constructor(public dialogRef: MdDialogRef<TagsAddComponent>) { }

  ngOnInit() {
    /* TagsService.getAllTags().then((val:any)=>{
     this.tags=val;
  }); */
   
  }

  remove(e){

  }
  selectTag(sTag,sColor){
     let a:any= this.tagname//document.getElementById('tagname')
     a.nativeElement.value=sTag;
     this.color =sColor;
     this.addtag();
  }
  addtag(){
   // let a:any= document.getElementById('tagname')
   let a:any= this.tagname;
     let b:any ={"value":"",
    "color":""} ;
     b.value=a.nativeElement.value;
     b.color=this.color
     this.dialogRef.close(b);
  }
  setcolor(color,i){
      this.color = color;
      this.colorindex =i;
  }

  
  // save(clear = false){
    
  //   this.userDB.put("", {type:"tag", link: []});
  // }
}

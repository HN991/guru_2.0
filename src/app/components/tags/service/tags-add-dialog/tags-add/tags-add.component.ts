import {ChangeDetectionStrategy, Component, OnInit, ViewChild} from '@angular/core';
import {MatDialogRef, MatSelect} from '@angular/material';
import { MessageService } from '../../../../../services/message.service';

@Component({
  selector: 'app-tags-add',
  templateUrl: './tags-add.component.html',
  styleUrls: ['./tags-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagsAddComponent {
  public defaultValue = '';
  color = '#E14473';
  tags;
  colorindex: number;
  tagname:string = '';

  colorPalette = [
    '#E14473',
    '#3EBC91',
    '#F2A837',
    '#57BC2F',
    '#5573BF',
    '#C37AC3'
  ];
  
  constructor(
    public dialogRef: MatDialogRef <TagsAddComponent>,
    public messageService: MessageService
  ) {
  }

  selectTag(tagName, tagColor) {
    this.tagname = tagName;
    this.color = tagColor;
    this.addtag();
  }
  addtag() {
    this.dialogRef.close({'value': this.tagname, 'color': this.color, "id":this.colorindex});
  }
  setcolor(color, i) {
    this.color = color;
    this.colorindex = i;
  }

  close(){
    this.dialogRef.close(false);
  }

  txtInput(ev){
    //this.tagname = ev.currentTarget.value;
    console.log(this.tagname);
    console.log(ev);
  }
}

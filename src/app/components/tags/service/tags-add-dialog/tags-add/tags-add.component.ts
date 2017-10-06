import { Component, OnInit, ViewChild } from '@angular/core';
import {MdDialog, MdDialogRef, MdInputModule, MdSelect} from '@angular/material';
import {TagsService} from "../../tags-add-dialog.service";

@Component({
  selector: 'app-tags-add',
  templateUrl: './tags-add.component.html',
  styleUrls: ['./tags-add.component.scss']
})
export class TagsAddComponent implements OnInit {
  public defaultValue = '';
  color;
  colorPalette = [
    '254,4,5',
    '255,128,3',
    '252,177,0',
    '38,180,80',
    '10,175,255',
    '255,0,255'
  ];

  @ViewChild('colorselect') colorSelect: MdSelect;

  constructor(public dialogRef: MdDialogRef<TagsAddComponent>) { }

  ngOnInit() {
  }

  remove(e){

  }

}

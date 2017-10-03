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
    '255,000,000',
    '190,000,255',
    '255,200,000',
    '000,090,255',
    '020,255,000'
  ];

  @ViewChild('colorselect') colorSelect: MdSelect;

  constructor(public dialogRef: MdDialogRef<TagsAddComponent>) { }

  ngOnInit() {
  }

  updateColorBox() {
    /*setTimeout(() => {
      //default select
      let o: any = document.getElementById('optionButtons').getElementsByClassName('mat-select-value-text')[0];
      this.color = this.colorPalette[0];
      if (o) {
        o.style.backgroundColor = `rgb(${this.color})`;
        this.colorSelect.change.subscribe((e) => {
          console.log(e);
          if (o) o.style.backgroundColor = `rgb(${e.value})`;
          this.TagsService.setColor(e.value);
        });
      }
    });*/
  }

  remove(e){

  }

}

import { Component, OnInit, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Component({
  selector: 'app-tags-add',
  templateUrl: './tags-add.component.html',
  styleUrls: ['./tags-add.component.scss']
})
export class TagsAddComponent implements OnInit {
  public defaultValue = '';

  constructor(public dialogRef: MdDialogRef<TagsAddComponent>) { }

  ngOnInit() {
  }

}

import { Component, OnInit, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Component({
  selector: 'bookmark-add-dialog',
  templateUrl: './add-dialog.component.html',
  styleUrls: ['./add-dialog.component.scss']
})
export class AddDialogComponent implements OnInit {
  public defaultValue:string = "";
  
  constructor(public dialogRef: MdDialogRef<AddDialogComponent>) { }

  ngOnInit() {
  }
}

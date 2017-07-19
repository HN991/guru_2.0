import { Component, OnInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
@Component({
  selector: 'app-activity-end',
  templateUrl: './activity-end.component.html',
  styleUrls: ['./activity-end.component.scss']
})
export class ActivityEndComponent implements OnInit {
  text :string;
  constructor(public dialogRef: MdDialogRef<ActivityEndComponent>) { }

  ngOnInit() {
  }

  response(response){
      this.dialogRef.close(response);
  }
}

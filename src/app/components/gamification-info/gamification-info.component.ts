import { Component, OnInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Component({
  selector: 'app-gamification-info',
  templateUrl: './gamification-info.component.html',
  styleUrls: ['./gamification-info.component.scss']
})
export class GamificationInfoComponent implements OnInit {

  constructor(
    public dialogRef: MdDialogRef<GamificationInfoComponent>,
  ) { }

  ngOnInit() {
  }

}

import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material';

@Component({
  selector: 'app-gamification-info',
  templateUrl: './gamification-info.component.html',
  styleUrls: ['./gamification-info.component.scss']
})
export class GamificationInfoComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<GamificationInfoComponent>,
  ) { }

  ngOnInit() {
  }

}

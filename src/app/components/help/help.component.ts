import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material';

@Component({
  selector: 'app-help',
  templateUrl: './help.component.html',
  styleUrls: ['./help.component.scss']
})
export class HelpComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<HelpComponent>,
  ) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    const cmpdata = {width: '70vw', height: 'auto'};
    document.getElementById('helpvid').style.width = cmpdata.width;
    document.getElementById('helpvid').style.height = cmpdata.height;
  }

}

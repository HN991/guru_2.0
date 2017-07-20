import { Component, OnInit, AfterViewInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.scss']
})
export class IntroComponent implements OnInit {

  constructor(public dialogRef: MdDialogRef<IntroComponent>) { }

  ngOnInit() {
  }

  ngAfterViewInit(){
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('app-intro');
    bg.parentElement.parentElement.style.backgroundColor = '#62b5f7';
  }

  close(){
    this.dialogRef.close()
  }

}

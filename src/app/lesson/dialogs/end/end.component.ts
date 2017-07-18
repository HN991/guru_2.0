import { Component, OnInit, AfterViewInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Component({
  selector: 'app-end',
  templateUrl: './end.component.html',
  styleUrls: ['./end.component.scss']
})
export class EndComponent implements OnInit {

  chapter: any;
  unit: any;
  lesson: any;

  constructor(public dialogRef: MdDialogRef<EndComponent>) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('end-comp');
    bg.parentElement.parentElement.style.backgroundColor = '#62b5f7';
    bg.parentElement.parentElement.style.backgroundImage = 'url(\'assets/endlessonback.png\')';
    bg.parentElement.parentElement.style.backgroundRepeat = 'no-repeat';
    bg.parentElement.parentElement.style.backgroundSize = 'cover';
  }

  close(page, id){
    let link: any = false;
    switch (page){
      case 'exam':
        link = `exam/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'shortnote':
        link = `shortnote/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'activity':
        link = `activity/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'lesson':
        link = `lesson/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'textbook':
        link = `textbook/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
    }
    this.dialogRef.close(link);
  }
}

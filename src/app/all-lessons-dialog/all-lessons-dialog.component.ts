import { Component, OnInit, Input, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { List } from 'immutable';
import { ChapterListService } from '../services/coursedb.service';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material';
import { Common } from '../services/common';
import {trigger, transition, animate, style} from '@angular/animations';
import { AppDefaultsService } from '../services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

@Component({
  selector: 'app-all-lessons-dialog',
  templateUrl: './all-lessons-dialog.component.html',
  styleUrls: ['./all-lessons-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('panels', [
      transition(':enter', [
        style({opacity: '0', transform: 'translateX(50%)'}),
        animate('300ms 300ms ease-in', style({opacity: '1', transform: 'translateX(0%)'}))
      ]),
      transition(':leave', [
        style({opacity: '1', transform: 'translateX(0%)'}),
        animate('200ms ease-out', style({opacity: '0', transform: 'translateX(0%)'}))
      ]),
    ]),
  ]
})
export class AllLessonsDialogComponent implements OnInit {

  grade:any;
  subject:any;
  chapters:List<any>;
  @Input() sel_chapter_id:number;
  units:List<any>;
  @Input() sel_unit_id:number;
  lessons:List<any>;
  isMobile:boolean;

  constructor(
    private router: Router,
    public dialogRef: MatDialogRef<AllLessonsDialogComponent>,
    public ads: AppDefaultsService,
    private changeRef: ChangeDetectorRef,
  ) { 
    this.isMobile = Common.variables.isMobile;
  }

  ngOnInit() {
    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;
    ChapterListService.AllChapters().then((data:any) => {
      this.chapters = data;
      if (this.sel_chapter_id && !this.isMobile) this.chapterSelect(this.sel_chapter_id);
      this.changeRef.detectChanges();
    });
  }
  
  chapterSelect(chapter:any){
    this.units = undefined;
    this.lessons = undefined;
    this.sel_chapter_id = chapter;
    ChapterListService.getChapterById(this.sel_chapter_id).then(data => {
      this.units = data.units;
      if (this.sel_unit_id) this.unitSelect(this.sel_unit_id);
      this.changeRef.detectChanges();
    });
  }
  gotoChapter(chapter:any){
    this.dialogRef.close();
    this.router.navigate(['unit', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.grade, this.subject, chapter ]);
  }
  
  unitSelect(unit:any){
    this.sel_unit_id = unit;
    this.lessons = undefined;
    ChapterListService.getUnitById(this.sel_chapter_id, this.sel_unit_id).then(data => {
      this.lessons = data.lessons;
      this.changeRef.detectChanges();
    });
  }
  gotoUnit(unit:any){
    this.dialogRef.close();
    this.router.navigate(['unit', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.grade, this.subject, this.sel_chapter_id, unit, 1 ]);
  }

  lessonSelect(lesson:any){
    this.dialogRef.close();
    this.router.navigate(['lesson', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.sel_chapter_id, this.sel_unit_id, lesson.id ]);
  }

  back(){
    if (this.lessons){
      this.lessons = undefined;
    } else if (this.units){
      this.units = undefined;
    }
  }

}

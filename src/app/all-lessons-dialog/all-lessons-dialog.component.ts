import { Component, OnInit, Input, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { List } from 'immutable';
import { ChapterListService } from '../services/coursedb.service';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material';

@Component({
  selector: 'app-all-lessons-dialog',
  templateUrl: './all-lessons-dialog.component.html',
  styleUrls: ['./all-lessons-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllLessonsDialogComponent implements OnInit {

  constructor(
    private router: Router,
    public dialogRef: MatDialogRef<AllLessonsDialogComponent>,
    private changeRef: ChangeDetectorRef,
  ) { }

  chapters:List<any>;
  @Input() sel_chapter_id:number;
  units:List<any>;
  @Input() sel_unit_id:number;
  lessons:List<any>;

  ngOnInit() {
    ChapterListService.AllChapters().then((data:any) => {
      this.chapters = data;
      if (this.sel_chapter_id) this.chapterSelect(this.sel_chapter_id);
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
    this.router.navigate(['unit', chapter ]);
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
    this.router.navigate(['unit', this.sel_chapter_id, unit, 1 ]);
  }

  lessonSelect(lesson:any){
    this.dialogRef.close();
    this.router.navigate(['lesson', this.sel_chapter_id, this.sel_unit_id, lesson.id ]);
  }

}

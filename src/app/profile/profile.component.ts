import { Component, OnInit, EventEmitter, Input, Output } from '@angular/core';
import { PageService } from '../services/page.service';
import { ChaptersDBService, UnitsDBService, LessonsDBService,
         Chapter, Unit, Lesson } from '../services/coursedb.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter;
  @Input() loaded = false;

  constructor(
    private pageService: PageService,
    private chaptersDBService: ChaptersDBService
  ) { }

  ngOnInit() {
    this.pageService.updatePageTitle('My Profile');
  }

  updateChart(chapter_id:number){
    this.chaptersDBService.getChapterById(chapter_id).then((chapter:Chapter)=>{
      
    });
  }

}

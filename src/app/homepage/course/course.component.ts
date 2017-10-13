import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChapterListService, Chapter, Unit,
  TextbookDBService, ShortnoteDBService } from '../../services/coursedb.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';


@Component({
  selector: 'app-home-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.scss']
})
export class InfoComponent implements OnInit {
  @Input() data: any= {units: []};
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  poster: any = '';
  
  private userDB: UserdbService;

  constructor(
    private iconService: IconService,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService
  ) {
    UserdbService.getInstance().then((inst:UserdbService)=>{
      this.userDB = inst;
    });
  }

  subscriptions = [];

  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.data = ChapterListService.getChapterById(value.id)
      this.pageService.updatePageTitle(this.data.name);
      this.iconService.buildUnitIcon(this.data.icon);
      if (this.data.poster != undefined){
        this.poster = 'assets/data/' + this.data.id + '/' + this.data.poster;
      }
    }));
  }

  showUnit(id: any){
    this.router.navigate(['unit', this.data.id,  id ]);
  }

  lessonExam(id: any){
    this.router.navigate(['quiz', this.data.id ]);
  }

  ngOnDestroy(){
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

}

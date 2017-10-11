import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChaptersDBService, UnitsDBService, LessonsDBService, 
  TextbookDBService, ShortnoteDBService,
  Chapter, Unit } from '../../services/coursedb.service';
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
    private chaptersDBService: ChaptersDBService,
    private unitsDBService: UnitsDBService,
    private lessonsDBService: LessonsDBService,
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
        this.chaptersDBService.getChapterById(value.id).then((data:Chapter) => {
          this.data = data;
          this.pageService.updatePageTitle(this.data.name);
          this.iconService.buildUnitIcon(this.data.icon);
          if (this.data.poster != undefined){
            this.poster = 'assets/data/' + this.data.id + '/' + this.data.poster;
          }
          this.unitsDBService.getAllUinits(this.data.id).then(data => {
            this.data.units = data;
            data.forEach(u => {
              u.knowladge = 0;
              u.lessons.forEach(l => {
                  let key:string = 'lesson_exam_'+this.data.id+"_"+u.id+"_"+l.id;
                  this.userDB.get(key).then((res:any)=>{
                    this.data.units[u.id].knowladge += res.knowladge;                
                  }).catch(()=>{
                  });
              });
            });
          });
        });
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

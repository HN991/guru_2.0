import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChapterListService, Chapter, Unit } from '../../services/coursedb.service';
import { AppDefaultsService } from '../../services/app-defaults.service';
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
  poster:any;
  background:any;
  
  private userDB: UserdbService;

  constructor(
    private iconService: IconService,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService
  ) {
    UserdbService.getInstance().then((inst:UserdbService)=>{
      this.userDB = inst;
    }).catch(r=>console.log(r));
  }

  subscriptions = [];
 
  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.data = ChapterListService.getChapterById(value.id)
      this.pageService.updatePageTitle(this.data.name);
      this.iconService.buildUnitIcon(this.data.icon);

      this.poster = undefined;
      let poster_url = 'assets/data/' + this.data.id + '/poster.png';
      AppDefaultsService.isFileExist(poster_url).then(()=>{
        this.poster = poster_url;        
      });
      

      let backgroundHTML:any = document.getElementsByClassName('background')[0];
      backgroundHTML.style.backgroundImage = 'none';
      this.background = undefined;
      let background_url = 'assets/data/' + this.data.id + '/background.jpg';
      AppDefaultsService.isFileExist(background_url).then(()=>{
        this.background = background_url;
        backgroundHTML.style.backgroundImage = 'url('+background_url+')';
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

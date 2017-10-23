import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChapterListService, Chapter, Unit } from '../../services/coursedb.service';
import { AppDefaultsService } from '../../services/app-defaults.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { Http } from '@angular/http';

@Component({
  selector: 'app-home-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.scss']
})
export class CourseComponent implements OnInit {
  @Input() data: any= {units: []};
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  poster:any;
  background:any;
  
  constructor(
    private iconService: IconService,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService,
    private userDB: UserdbService,
    private http: Http
  ) {
  }

  subscriptions = [];
 
  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.data = ChapterListService.getChapterById(value.id)
      this.pageService.updatePageTitle(this.data.name);
      this.iconService.buildUnitIcon(this.data.icon);

      this.poster = 'assets/data/' + this.data.id + '/poster.png';
      //this.isFileExist(poster_url).then(()=>{
      //  this.poster = poster_url;        
      //});
      

      let backgroundHTML:any = document.getElementsByClassName('background')[0];
      backgroundHTML.style.backgroundImage = 'none';
      this.background = 'assets/data/' + this.data.id + '/background.jpg';
      //this.isFileExist(background_url).then(()=>{
        backgroundHTML.style.backgroundImage = 'url('+ this.background +')';
      //});

    }));
  }

  public isFileExist(file){
    return new Promise<any>((resolve, reject)=>{
      this.http.get(file).toPromise().then(r=>resolve(true)).catch(e=> {
        console.log(e);
        reject(e);
      });
    });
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

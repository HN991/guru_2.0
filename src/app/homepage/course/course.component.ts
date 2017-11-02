import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChapterListService, Chapter, Unit } from '../../services/coursedb.service';
import { AppDefaultsService } from '../../services/app-defaults.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { Http } from '@angular/http';
import {MdDialog, MdDialogRef} from '@angular/material';
//import {ExtraResourcesComponent} from './extra-resources/extra-resources.component';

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
    private http: Http,
    public dialog: MdDialog
  ) {
  }

  openDialog(): void {
  //  const dialogRef = this.dialog.open(ExtraResourcesComponent, {
  //    width: 'auto',
  //  });

  //  dialogRef.afterClosed().subscribe(result => {
  //    console.log('The dialog was closed');
  //  });
  }
subscriptions = [];

  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.data = ChapterListService.getChapterById(value.id)
      this.pageService.updatePageTitle(this.data.name);
      this.iconService.buildUnitIcon(this.data.icon);

      this.poster = undefined;
      let poster_url = 'assets/data/' + this.data.id + '/poster.png';
      this.isFileExist(poster_url).then(()=>{
       this.poster = poster_url;
      }).catch(()=>{

      });


      let backgroundHTML:any = document.getElementsByClassName('background')[0];
      backgroundHTML.style.backgroundImage = 'none';
      let background_url = 'assets/data/' + this.data.id + '/background.jpg';
      this.background = background_url;
      this.isFileExist(background_url).then(()=>{
        backgroundHTML.style.backgroundImage = 'url('+ background_url +')';
      }).catch(()=>{

           backgroundHTML.style.backgroundImage = 'url()';
      });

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

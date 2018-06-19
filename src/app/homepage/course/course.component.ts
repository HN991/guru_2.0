import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter,
  ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ChapterListService, mainDB } from '../../services/coursedb.service';
import { AppDefaultsService } from '../../services/app-defaults.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { Common } from '../../services/common';

import { Http } from '@angular/http';
import { MdDialog, MdDialogRef } from '@angular/material';
import { ExtraResourcesComponent } from './extra-resources/extra-resources.component';
import { Chapter } from '../../models/chapter.model';
import { MessageService} from '../../services/message.service';
import { AlertService } from '../../services/alert/alert.service';

@Component({
  selector: 'app-home-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class CourseComponent implements OnInit {
  @Input() data: Chapter;
  @Input() units:any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  poster:any = false;
  background:any;
  links:any;

  constructor(
    private iconService: IconService,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService,
    private userDB: UserdbService,
    private _mainDB: mainDB,
    private http: Http,
    private changeRef: ChangeDetectorRef,
    public dialog: MdDialog,
    public messageService: MessageService
  ) {
  }

  openDialog(): void {
    //dialogRef.componentInstance.links = this.data.links;
    this._mainDB.get('additional').then((data:any)=>{
      const dialogRef = this.dialog.open(ExtraResourcesComponent, {
        width: 'auto',
      });
      
      this.links = data.links || [];
      dialogRef.componentInstance.links = this.links;
      dialogRef.afterClosed().subscribe(result => {
        console.log('The dialog was closed');
      });
    }).catch(()=>{
      //alert("no data");
      AlertService.alert('Error', 'Additional Learning Aid found');
    });
  }
  subscriptions = [];

  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      ChapterListService.getChapterById(value.id).then(data => {
        this.data = data
        this.pageService.updatePageTitle(this.data.name);
        this.iconService.buildUnitIcon(this.data.icon);

        this.poster = false;
        let poster_url = 'assets/data/' + this.data.id + '/poster.png';
        Common.isFileExist(this.http, poster_url).then(()=>{
          this.poster = poster_url;
          this.changeRef.markForCheck();
        });
        
        let backgroundHTML:any = document.getElementsByClassName('background')[0];
        backgroundHTML.style.backgroundImage = 'none';
        let background_url = 'assets/data/' + this.data.id + '/background.jpg';
        this.background = background_url;
        //backgroundHTML.style.backgroundImage = 'url()';
        Common.isFileExist(this.http, background_url).then(()=> {
          backgroundHTML.style.backgroundImage = 'url('+ background_url +')';
          this.changeRef.markForCheck();
        });
        
        this.changeRef.markForCheck();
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
    
    /* let backgroundHTML:any = document.getElementsByClassName('background')[0];
    backgroundHTML.style.backgroundImage = 'none'; */
  }

}

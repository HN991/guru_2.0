import { ChangeDetectionStrategy, Component, AfterViewInit, ViewChild, ChangeDetectorRef,
         Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';
import { MdDialog, MdDialogRef } from '@angular/material';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { Headers, Http } from '@angular/http';

import { PageService } from '../services/page.service';
import { LogginService } from '../services/loggin.service';
import { UserdbService } from '../services/userdb.service';
import { SoundService } from '../services/sound.service';
import { ChapterListService } from '../services/coursedb.service';
import { LearningPointsService} from '../services/learning-points.service';

import { IntroComponent } from './intro/intro.component';

import { List } from 'immutable';
import { Chapter } from '../models/chapter.model';

import { MessageService} from '../services/message.service';

//import bodymovin from 'bodymovin';

declare var SVGRect;

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements AfterViewInit {

  @ViewChild('video') video;
  @Input() view:boolean;
  chapters;
  subscriptions = [];
  
  constructor(public http: Http, 
    private _componentFactoryResolver: ComponentFactoryResolver,
    private router: Router,
    private pageService: PageService,
    private dialog: MdDialog,
    private soundService: SoundService,
    private userDB: UserdbService,
    private chapterListService: ChapterListService,
    private learningPointsService: LearningPointsService,
    private changeDetectorRef: ChangeDetectorRef,
    public messageService: MessageService
  ){

    // UserdbService.getInstance().then((inst:UserdbService)=>{
    //   this.userDB = inst;
    // }).catch(r=>console.log(r));
    ChapterListService.AllChapters().then((chaps:Chapter[])=>{
      this.chapters = chaps;
      this.changeDetectorRef.markForCheck();
    });
    this.learningPointsService.init();
    
    /* this.subscriptions.push(LogginService.loginEvent.subscribe(r=>{
      
    })); */
  }


  ngAfterViewInit(){
    setTimeout(()=>{
      this.view = window['mobilecheck']();
      this.changeDetectorRef.markForCheck();
      
      this.video.nativeElement.addEventListener('loadeddata', () => {
        if (!window['mobilecheck']()) this.video.nativeElement.style.display = 'block'; 
      }, false);
      
      this.pageService.updatePageTitle('');
      this.subscriptions.push(this.pageService.common.subscribe((e)=>{
        if (e == 'switchView') {
          this.view = !this.view;
          this.changeDetectorRef.markForCheck();
        };
      }));

      //if (!LogginService.isLogged()) return;

      this.changeDetectorRef.detectChanges();

      if ((window['firsttime_dialog'] == undefined || window['firsttime_dialog'] !== false))
        this.userDB.get('firsttime_dialog').then((res:any)=>{
            if (
              (res.value == undefined || !res.value)) 
              this.showDialog(res);
          }
          ,error => this.showDialog() );
    });
  }

  showDialog(doc = undefined){
    setTimeout(()=>{
      let cmpdata = {width:'auto', height:'auto'};
      if (window['mobilecheck']()){
        cmpdata.height = "80vh";
      } else {
        cmpdata.width = "80vw";
      }
      
      let dialogRef = this.dialog.open(IntroComponent, cmpdata);
      let s = dialogRef.afterClosed().subscribe(val => {
        if (doc !== undefined){
          doc.value = val;
        } else doc = {value:val};
        this.userDB.put('firsttime_dialog', doc);
        s.unsubscribe();
      });
    }, 3000);
    window['firsttime_dialog'] = true;
  }

  chapterClick(id: Number){
    this.router.navigate(['chapter', id]);
  }

  finalExam(){
    this.router.navigate(['quiz']);
  }

  ngOnDestroy(){
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }
}
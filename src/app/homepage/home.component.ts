import { Component, AfterViewInit, ViewChild, 
         Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';
import { MdDialog, MdDialogRef } from '@angular/material';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { Headers, Http } from '@angular/http';

import { PageService } from '../services/page.service';
import { UserService } from '../services/user.service';
import { UserdbService } from '../services/userdb.service';
import { SoundService } from '../services/sound.service';
import { ChaptersDBService, UnitsDBService, LessonsDBService, 
  TextbookDBService, ShortnoteDBService } from '../services/coursedb.service';

import { IntroComponent } from './intro/intro.component';

import bodymovin from 'bodymovin';

declare var SVGRect;

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {

  @ViewChild('video') video;
  chapters;

  constructor(public http: Http, 
    private _componentFactoryResolver: ComponentFactoryResolver,
    private router: Router,
    private pageService: PageService,
    private chaptersDBService: ChaptersDBService,
    private dialog: MdDialog,
    private userService: UserService,
    private userdb: UserdbService,
    private soundService: SoundService
  ){}

  view:boolean;

  subscriptions = [];

  ngAfterViewInit(){
    setTimeout(()=>{
      this.video.nativeElement.addEventListener('loadeddata', () => {
        this.video.nativeElement.style.display = 'block'; 
      }, false);
      
      this.pageService.updatePageTitle('');
      this.subscriptions.push(this.pageService.common.subscribe((e)=>{
        if (e == 'switchView') this.view = !this.view; 
      }))

      this.chaptersDBService.getAllChapters().then(val => this.chapters = val);

      if (!this.userService.isLogged) return;

      this.userdb.get('firsttime_dialog').then((res:any)=>{
          if ((res.value == undefined || !res.value) && !window['firsttime']) this.showDialog();
        }
        ,error => this.showDialog() );
    });
  }

  showDialog(){
    setTimeout(()=>{
      let dialogRef = this.dialog.open(IntroComponent, {
        width: '80%',
      });
      dialogRef.afterClosed().subscribe(val => {
        this.userdb.put('firsttime_dialog', {value:val});
      });
      window['firsttime'] = true;
    }, 3000);
  }

  chapterClick(id: Number){
    this.router.navigate(['chapter', id]);
  }

  ngOnDestroy(){
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }
}
import { ChangeDetectionStrategy, Component, AfterViewInit, ViewChild, ChangeDetectorRef, Input } from '@angular/core';
import { MatDialog } from '@angular/material';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { HttpClient } from '@angular/common/http';

import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { ChapterListService } from '../services/coursedb.service';
import { LearningPointsService} from '../services/learning-points.service';

//import { IntroComponent } from './intro/intro.component';

import { Chapter } from '../models/chapter.model';

import { MessageService} from '../services/message.service';
import { LogginService } from '../services/loggin.service';
import { AlertService } from '../services/alert/alert.service';
import { Common } from '../services/common';
import { environment } from '../../environments/environment';
import { AppDefaultsService } from '../services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';
import { UserService } from '../services/user.service';

// import bodymovin from 'bodymovin';

//declare var SVGRect;

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements AfterViewInit {

  @Input() view: boolean;
  chapters;
  subscriptions = [];

  loaded = false;
  pageLodingProgress;

  grade:any;
  subject:any;

  constructor(public http: HttpClient,
    private router: Router,
    private pageService: PageService,
    private dialog: MatDialog,
    private userDB: UserdbService,
    private route: ActivatedRoute,
    private learningPointsService: LearningPointsService,
    private changeDetectorRef: ChangeDetectorRef,
    private alertService: AlertService,
    public ads: AppDefaultsService,
    private userservice: UserService,
    private chapterListService: ChapterListService,
    public messageService: MessageService
  ) {
    this.pageLodingProgress = this.alertService.showProgress('Loading Lessons...');

    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      if (value.g){
        Common.variables.selected_grade = value.g == 'al' ? 'al' : `g${value.g}`
        this.userservice.set_settings('last_selected_grade', value.g);
      } else {
        this.pageLodingProgress.close();
        this.router.navigate(['category']);
        return;
      }
      if (value.s){
        Common.variables.selected_subject = value.s;
        this.userservice.set_settings('last_selected_subject', Common.variables.selected_subject);

        window['mainHeaderTxt'] = messageService.get('num_'+value.g) + " " + this.messageService.get(Common.variables.selected_subject);
      } else {
        this.pageLodingProgress.close();
        this.router.navigate(['category', value.g]);
        return;
      }
      Common.variables.path = `${Common.variables.selected_grade}_${environment.lang}_${Common.variables.selected_subject}`

      Common.events.emit('LOAD_CHAPTERS');
      this.chapterListService.loadChapterData().then(_=>{
        ChapterListService.AllChapters().then((chaps: Chapter[]) => {
          this.chapters = chaps;
          this.loaded = true;
          this.changeDetectorRef.markForCheck();
        }).catch(()=>{
          this.alertService.alert('Error', 'Error loading data.');
          this.loaded = true;
        }).finally(()=>{
          this.pageLodingProgress.close();
        });
      }).catch(error=>{
        console.log(error);
        this.pageLodingProgress.close();
      });

      ChapterListService.events.subscribe(r => {
        if (r === ChapterListService.EVENT_KNOWLEDGE_UPDATED) {
          ChapterListService.AllChapters().then((chaps: Chapter[]) => {
            this.chapters = chaps;
            this.changeDetectorRef.markForCheck();
          });
        }
      });

    }));

    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;

    localStorage.removeItem('sel_chapter');
    localStorage.removeItem('sel_unit');
    localStorage.removeItem('sel_lesson');
  }

  ngAfterViewInit() {
    //setTimeout(() => {
      this.view = true; //Common.variables.isMobile;
      //this.changeDetectorRef.markForCheck();

      /* this.video.nativeElement.addEventListener('loadeddata', () => {
        if (!Common.variables.isMobile) this.video.nativeElement.style.display = 'block';
      }, false); */

      this.pageService.updatePageTitle(window['mainHeaderTxt']);
      
      /* this.subscriptions.push(this.pageService.common.subscribe((e) => {
        if (e == 'switchView') {
          this.view = !this.view;
          this.changeDetectorRef.markForCheck();
        };
      })); */

     // if (this.logginService.isLogged() == false || this.logginService._isLoggedGuest == false) return;

      /* if (window['firsttime_dialog'] !== true) {
        this.userDB.get('firsttime_dialog').then((res: any) => {
          if ( !res ) { this.showDialog(); } else if ( res && res.value !== true ) { this.showDialog(res); }
        }).catch( () => {
          if (this.logginService.isLogged()) { this.showDialog() }
        });
      } */
      this.changeDetectorRef.markForCheck();
    //});
  }

  showDialog(doc = undefined) {
    /* setTimeout(() => {
      const cmpdata = {width: 'auto', height: 'auto', panelClass: 'app-intro-dialog'};
      if (Common.variables.isMobile) {
        cmpdata.height = '80vh';
      } else {
        cmpdata.width = '67vw';
      }

      const dialogRef = this.dialog.open(IntroComponent, cmpdata);
      const s = dialogRef.afterClosed().subscribe(val => {

        if (doc == undefined) { doc = {value: (val == true || val == 'checked')} } else { doc.value = (val == 'checked'); }
        this.userDB.put('firsttime_dialog', doc);
        s.unsubscribe();

      });
    }, 3000); */
    window['firsttime_dialog'] = true;
  }

  chapterClick(id: Number) {
    this.router.navigate(['unit', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, id ]);
  }

  finalExam() {
    this.router.navigate(['quiz', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject]);
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }
}

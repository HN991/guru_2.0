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

  constructor(public http: HttpClient,
    private router: Router,
    private pageService: PageService,
    private dialog: MatDialog,
    private userDB: UserdbService,
    private route: ActivatedRoute,
    private learningPointsService: LearningPointsService,
    private changeDetectorRef: ChangeDetectorRef,
    private chapterListService: ChapterListService,
    public messageService: MessageService
  ) {
    this.pageLodingProgress = AlertService.showProgress('Loading Lessons...');

    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      if (value.g){
        window['grade'] = `g${value.g}`
      }
      if (value.s){
        window['subject'] = value.s;
        window['mainHeaderTxt'] = messageService.get('num_'+window['grade']) + this.messageService.get(window['subject']);
      }

      Common.events.emit('LOAD_CHAPTERS');
      this.chapterListService.loadChapterData().then(_=>{
        ChapterListService.AllChapters().then((chaps: Chapter[]) => {
          this.chapters = chaps;
          this.loaded = true;
          this.pageLodingProgress.close();
          this.changeDetectorRef.markForCheck();
        
          this.learningPointsService.init();
        }).catch(()=>{
          AlertService.alert('Error', 'Error loading data.');
          this.loaded = true;
          this.pageLodingProgress.close();
        });
      }).catch(error=>{
        this.pageLodingProgress.close();
        console.log(error);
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

  }

  ngAfterViewInit() {
    //setTimeout(() => {
      this.view = true; //window['isMobile'];
      //this.changeDetectorRef.markForCheck();

      /* this.video.nativeElement.addEventListener('loadeddata', () => {
        if (!window['isMobile']) this.video.nativeElement.style.display = 'block';
      }, false); */

      this.pageService.updatePageTitle(window['mainHeaderTxt']);
      
      /* this.subscriptions.push(this.pageService.common.subscribe((e) => {
        if (e == 'switchView') {
          this.view = !this.view;
          this.changeDetectorRef.markForCheck();
        };
      })); */

     // if (LogginService.isLogged() == false || LogginService._isLoggedGuest == false) return;

      /* if (window['firsttime_dialog'] !== true) {
        this.userDB.get('firsttime_dialog').then((res: any) => {
          if ( !res ) { this.showDialog(); } else if ( res && res.value !== true ) { this.showDialog(res); }
        }).catch( () => {
          if (LogginService.isLogged()) { this.showDialog() }
        });
      } */
      this.changeDetectorRef.markForCheck();
    //});
  }

  showDialog(doc = undefined) {
    /* setTimeout(() => {
      const cmpdata = {width: 'auto', height: 'auto', panelClass: 'app-intro-dialog'};
      if (window['isMobile']) {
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
    //this.router.navigate(['chapter', id]);
    this.router.navigate(['unit', id ]);
  }

  finalExam() {
    this.router.navigate(['quiz']);
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }
}

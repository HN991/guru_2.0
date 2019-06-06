import { ViewChild, Renderer, ElementRef, Component, OnInit, EventEmitter,
  ChangeDetectionStrategy, ChangeDetectorRef,
  Input, Output, OnDestroy, HostListener } from '@angular/core';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { User, LogginService } from '../../services/loggin.service';
import { ChapterListService } from '../../services/coursedb.service';
import { LearningPointsService } from '../../services/learning-points.service';
import { IconService } from '../../services/icon.service';
import { flush } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { MdDialog, MdDialogRef } from '@angular/material';
import { EditDialogComponent } from '../edit-dialog/edit-dialog.component';
import { Ng2ImgMaxService } from 'ng2-img-max';
import { List } from 'immutable';
import { Chapter } from '../../models/chapter.model';

@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.component.html',
  styleUrls: ['./leaderboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeaderboardComponent implements OnInit {
// @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter;
  @Input() loaded = false;
  chart_loded: boolean =false;
  public chartData: Array<any> = [];
  public chartLabels: Array<any> = [];
  public chartType: string = 'line';
  public chartOptions: any = {
    responsive: true
  };
  public chartColors: Array<any> = [
    { // Goal 1
      backgroundColor: 'rgba(128,173,246, .5)',
      borderColor: 'rgba(24,106,238, .5)',
      pointBackgroundColor: 'rgba(148,159,177,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(148,159,177,0.8)'
    },
    { // Goal 2
      backgroundColor: 'rgba(190, 128, 246, .5)',
      borderColor: 'rgba(143, 0, 189, .5)',
      pointBackgroundColor: 'rgba(148,159,177,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(148,159,177,0.8)'
    },
    { // Goal 3
      backgroundColor: 'rgba(84, 241, 89, .5)',
      borderColor: 'rgba(0, 169, 5, .5)',
      pointBackgroundColor: 'rgba(148,159,177,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(148,159,177,0.8)'
    }
  ];
  public chartLegend: boolean = true;
  @ViewChild('fileInput', {static: false}) fileInput: ElementRef;
  chapters;
  user: User;

  points = 0;
  progress = 0;

  constructor(
    private changeRef: ChangeDetectorRef,
    private pageService: PageService,
    private iconService: IconService,
    private dialog: MdDialog,
    private userDB: UserdbService,
    private logginService: LogginService,
    public sanitizer: DomSanitizer,
    private ng2ImgMax: Ng2ImgMaxService,
    private renderer: Renderer
  ) {
    ChapterListService.AllChapters().then((chaps: Chapter[]) => {
      this.chapters = chaps;
      this.chapters.forEach((element: Chapter) => {
        this.iconService.buildChapterIcon(`chapter_${element.id}`, element.icon);
        setTimeout(() => {
          this.updateColor(`profile_chapter_${element.id}`);
          this.changeRef.markForCheck();
        });
      });
      console.log(this.chapters);
    });

    this.logginService.getUser()
      .then((u: User) =>{
        this.user = u;
        this.changeRef.markForCheck();        
      })
      .catch(r => console.log(r));

    console.log('height', document.documentElement.clientHeight);
  }

  ngOnInit() {
    this.pageService.updatePageTitle('Leaderboard');
    this.points = LearningPointsService.TOTAL_POINTS;
    this.userDB.getDatabase().find({
      selector : {
        type : 'completion'
      }
    })
    .then(result => {
      const cnt = result.docs.length;
      this.progress = Math.ceil(cnt * 100 / 500);
      this.changeRef.markForCheck();      
    });
  }
  getImagePreview(file: File) {
    const reader: FileReader = new FileReader();
    reader.onload = (e:any) => {
      this.user.image = e.target.result;
      this.logginService.updateUserProfile(this.user);
      this.changeRef.markForCheck();      
    };
    reader.readAsDataURL(file);
  }

  addNewStyle(newStyle) {
    let styleElement = document.getElementById('styles_js');
    styleElement.appendChild(document.createTextNode(newStyle));
    this.changeRef.markForCheck();    
  }

  updateColor(id){
    let svg = document.getElementById(id);
    if (svg){
      let color = svg.getAttribute('ng-reflect-color');
      this.addNewStyle(`#${id} /deep/ path {color:${color} !important; stroke:${color} !important; fill:${color} !important; }`)
      this.changeRef.markForCheck();    
    }
  }
}

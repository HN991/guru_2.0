import { ViewChild, ElementRef, Component, OnInit, EventEmitter, Input, Output, HostListener, ChangeDetectionStrategy, ChangeDetectorRef, Renderer2 } from '@angular/core';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { User, LogginService } from '../services/loggin.service';
import { ChapterListService} from '../services/coursedb.service';
import { LearningPointsService } from '../services/learning-points.service';
import { IconService } from '../services/icon.service';
import { DomSanitizer } from '@angular/platform-browser';
import { MatDialog } from '@angular/material';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { Ng2ImgMaxService } from 'ng2-img-max';
import * as moment from 'moment';
import { Chapter } from '../models/chapter.model';
import { MessageService } from '../services/message.service';
import { GamificationInfoComponent } from '../components/gamification-info/gamification-info.component';
import { CommonUserSettingsService } from '../services/common-user-settings.service';
import { Common } from '../services/common';
import { AppDefaultsService } from '../services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileComponent implements OnInit {
  // @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter;
  @Input() loaded = false;
  chart_loded = false;
  chart_msg: string = undefined;
  item = 'overall';
  isMobile: boolean;
  public lineChartData: Array<any> = [
    {data: [], label: this.messageService.get('marks')},
    // {data: [], label: 'knowledge'},
  ];
  public lineChartLabels: Array<any> = [];
  public lineChartOptions: any = {
    responsive: true,
      scales: {
        xAxes: [{
          scaleLabel: {
            display: true,
            labelString: this.messageService.get('try')
          }
        }]
      }
  };
  public lineChartColors: Array<any> = [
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
  public lineChartLegend = true;
  public lineChartType = 'line';

  // Initialize random data for the demo
  private now = moment().endOf('day').toDate();
  private time_ago = moment().startOf('day').subtract(10, 'year').toDate();
  /* data = d3.timeDays(this.time_ago, this.now).map((dateElement: any, index: number) => {
    return {
      date: dateElement,
      details: Array.apply(null, new Array(Math.floor(Math.random() * 15))).map((e: number, i: number, arr: any) => {
        return {
          'name': 'Project ' + Math.round(Math.random() * 10),
          'date': function () {
            var projectDate = new Date(dateElement.getTime());
            projectDate.setHours(Math.floor(Math.random() * 24))
            projectDate.setMinutes(Math.floor(Math.random() * 60));
            return projectDate;
          }(),
          'value': 3600 * ((arr.length - i) / 5) + Math.floor(Math.random() * 3600) * Math.round(Math.random() * (index / 365))
        }
      }),
      init: function () {
        this.total = this.details.reduce((prev: number, e: any) => {
          return prev + e.value;
        }, 0);
        return this;
      }
    }.init();
  }); */

  // Set custom color for the calendar heatmap
  color = '#6599ef';

  // Set overview type (choices are year, month and day)
  overview = 'year';

  @ViewChild('fileInput', {static: false}) fileInput: ElementRef;
  chapters;
  user: User;

  points = 0;
  progress = 0;

  grade:any;
  subject:any;
  
  selectedChapter: number;

  // Handler function
  print(val: object): void {
    console.log(val);
  }

  constructor(
    private pageService: PageService,
    private iconService: IconService,
    private dialog: MatDialog,
    private userDB: UserdbService,
    public logginService: LogginService,
    public sanitizer: DomSanitizer,
    private ng2ImgMax: Ng2ImgMaxService,
    private changeRef: ChangeDetectorRef,
    private renderer: Renderer2,
    public ads: AppDefaultsService,
    public messageService: MessageService
  ) {
    if (Common.variables.isMobile) {
      this.isMobile = true;
    }
    /* ChapterListService.AllChapters().then((chaps: Chapter[]) => {
      this.chapters = chaps;
      this.chapters.forEach((element: any) => {
        this.iconService.buildChapterIcon(`chapter_${element.id}`, element.icon);
        setTimeout(() => {
          this.updateColor(`profile_chapter_${element.id}`);
        });
        this.userDB.getChapter_Exam_grade(element.id).then(grade => {
          element.grade = !grade || grade == 0 ? 'Not available' : grade;
          this.changeRef.markForCheck();
        })
      });
      this.changeRef.markForCheck();
    }); */

    this.logginService.getUser()
    .then((u: User) => this.user = u )
    .catch(r => console.log(r));

    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;
  }

  @HostListener('window:resize')
  height() {
    // console.log('height', document.documentElement.clientHeight);
    return document.documentElement.clientHeight;
  }

  openFileDialog() {
    const event = new MouseEvent('click', {bubbles: true});
    this.fileInput.nativeElement.dispatchEvent(event);
  }

  onProfileImageChange(event) {
    console.log('File ', event);
    const image = event.target.files[0];
    this.getImagePreview(image);

    /* this.ng2ImgMax.resizeImage(image, 125, 125).subscribe(
      result => {
        const uploadedImage = new File([result], result.name);
        this.getImagePreview(uploadedImage);
      },
      error => {
        console.log('😢 Oh no!', error);
      }
    ); */
  }

  getImagePreview(file: File) {
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      this.user.image = e.target.result;
      console.log(JSON.stringify(e));
      this.logginService.updateUserProfile(this.user);
      this.changeRef.markForCheck();
    };
    reader.onerror = (e: any) => {
      console.log('😢 Oh no!');
      console.log(JSON.stringify(e));
    };
    reader.readAsDataURL(file);
  }

  ngOnInit() {
    this.pageService.updatePageTitle(this.messageService.get('my_profile'));
    this.points = LearningPointsService.TOTAL_POINTS;
    LearningPointsService.events.subscribe(r => this.points = r );

    ChapterListService.getChapterExamKnowledge().then((r: any) => {
      this.progress = r.avarage;
      this.changeRef.markForCheck();
    })

  }

  ngOnDestroy() {
    const styleElement = document.getElementById('styles_js');
    styleElement.innerHTML = '';
  }

  updateColor(id) {
    const svg = document.getElementById('circle_' + id);
    if (svg) {
      let color = svg.getAttribute('stroke');
      if (color === null) { color = '#cecece'; }
      this.addNewStyle(`#${id} path {color:${color} !important; stroke:${color} !important; fill:${color} !important; }`)
      this.changeRef.markForCheck();
    }
  }

  addNewStyle(newStyle) {
    const styleElement = document.getElementById('styles_js');
    styleElement.appendChild(document.createTextNode(newStyle));
  }
  updateChart(c_id: number) {
    this.selectedChapter = c_id;
    this.chart_loded = false;
    this.chart_msg = '';

    if (c_id !== 0) {
      this.userDB.getChapterGrades().then((kmap: any) => {
        if (kmap !== undefined && kmap.chapterknowledgeMap !== undefined
          && kmap.chapterknowledgeMap[c_id] !== undefined) {
          const map = kmap.chapterknowledgeMap;
          const labels: any = [''];
          const xGrade = [0];

          let grd: Array<any> = map[c_id].grade;
          grd = grd.slice(grd.length - 100, grd.length);
          for (let index = 0; index < grd.length; index++) {
            labels.push((index + 1).toString());
            xGrade.push(isNaN(grd[index]) || grd[index] == Infinity ? 0 : grd[index]);
          }

          setTimeout(() => {
            this.lineChartLabels = labels;
            this.changeRef.markForCheck();
          }, 50);
            this.lineChartData = [
              {data: xGrade, label: this.messageService.get('marks')},
            ];
            this.changeRef.markForCheck();
          this.chart_loded = true;
        } else {
          this.chart_msg = this.messageService.get('no_data');
        }

        this.changeRef.markForCheck();
      }).catch(r => {
        console.log(r);
        this.chart_msg = this.messageService.get('no_data');
        this.changeRef.markForCheck();
      });
    } else {
      this.userDB.getFinal_Exam_grade().then((grd: Array<any>) => {
        const labels: any = [''];
        const xGrade = [0];

        grd = grd.slice(grd.length - 100, grd.length);
        for (let index = 0; index < grd.length; index++) {
          labels.push((index + 1).toString());
          xGrade.push(isNaN(grd[index]) || grd[index] == Infinity ? 0 : grd[index]);
        }

        setTimeout(() => {
          this.lineChartLabels = labels;
          this.changeRef.markForCheck();
        }, 50);
          this.lineChartData = [
            {data: xGrade, label: this.messageService.get('marks')},
          ];
          this.changeRef.markForCheck();
        this.chart_loded = true;
      }).catch(r => {
        console.log(r);
        this.chart_msg = this.messageService.get('no_data');
        this.changeRef.markForCheck();
      });
    }
  }

  chartHovered(e) { }
  chartClicked(e) { }


  // document.querySelector(".cdk-overlay-pane")[0].style.maxHeight =


  editProfile() {
    this.logginService.getUser().then((user: User) => {
      const dialogRef = this.dialog.open(EditDialogComponent, { width: '60%'});
      dialogRef.componentInstance.userName = user.userName;
      dialogRef.componentInstance.fullname = user.fullName;
      dialogRef.componentInstance.email = user.email;
      dialogRef.componentInstance.school = user.school;
      dialogRef.componentInstance.birthday = user.birthday;
      dialogRef.componentInstance.grade = user.grade;
      dialogRef.componentInstance.image = user.image;
      CommonUserSettingsService.getPasswordHint(user.userName).then((r: any) => {
        dialogRef.componentInstance.passhint = r;
      });
      const ds = dialogRef.afterClosed().subscribe(val => {
        this.changeRef.markForCheck();
        ds.unsubscribe();
        if (val.passchanged) {
          this.logginService.login([this.logginService.userData.userName, val.password]);
        }
      });
    });
  }

  logout() {
    this.logginService.logout();
  }

  gamificationInfo() {
    const dialogRef = this.dialog.open(GamificationInfoComponent, {});
    const ds = dialogRef.afterClosed().subscribe(val => {
      if (val) {

      }
      ds.unsubscribe();
    });
  }
  changeReport(i) {
    this.item = i;
  }

}

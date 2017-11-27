import { ViewChild, Renderer, ElementRef, Component, OnInit, EventEmitter, 
  Input, Output, OnDestroy, HostListener, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { User, LogginService } from '../services/loggin.service';
import { ChapterListService} from '../services/coursedb.service';
import { LearningPointsService } from '../services/learning-points.service';
import { IconService } from '../services/icon.service';
import { flush } from "@angular/core/testing";
import { DomSanitizer } from '@angular/platform-browser';
import { MdDialog, MdDialogRef } from '@angular/material';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { Ng2ImgMaxService } from 'ng2-img-max';
import { window } from "rxjs/operator/window";
import * as moment from 'moment';
import * as d3 from 'd3';
import { List } from 'immutable';
import { Chapter } from '../models/chapter.model';
import { Unit } from '../models/unit.model';
import { Lesson } from '../models/lesson.model';
import { MessageService} from '../services/message.service';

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
  chart_loded: boolean = false;
  chart_msg: string = undefined;

  public lineChartData:Array<any> = [
    {data: [], label: this.messageService.get('marks')},
    //{data: [], label: 'knowledge'},
  ];
  public lineChartLabels:Array<any> = [];
  public lineChartOptions:any = {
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
  public lineChartColors:Array<any> = [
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
  public lineChartLegend:boolean = true;
  public lineChartType:string = 'line';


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

  // Handler function
  print(val: object):void {
    console.log(val);
  }

  @ViewChild('fileInput') fileInput:ElementRef;
  chapters;
  user:User;

  points = 0;
  progress = 0;

  constructor(
    private pageService: PageService,
    private iconService: IconService,
    private dialog: MdDialog,
    private userDB: UserdbService,
    private logginService: LogginService,
    public sanitizer: DomSanitizer,
    private ng2ImgMax: Ng2ImgMaxService,
    private changeRef: ChangeDetectorRef,
    private renderer:Renderer,
    private messageService: MessageService
  ) {
    ChapterListService.AllChapters().then((chaps:Chapter[])=>{
      this.chapters = chaps;
      this.chapters.forEach((element:Chapter) => {
        this.iconService.buildChapterIcon(`chapter_${element.id}`, element.icon);
        setTimeout(()=>{
          this.updateColor(`profile_chapter_${element.id}`);
        });
        this.changeRef.markForCheck();
      });
    });

    this.logginService.getUser()
    .then((u:User)=> this.user = u )
    .catch(r=>console.log(r));
  }

  @HostListener('window:resize')
  height() {
    //console.log('height', document.documentElement.clientHeight);
    return document.documentElement.clientHeight;
  }

  openFileDialog(){
    let event = new MouseEvent('click', {bubbles: true});
    this.renderer.invokeElementMethod(this.fileInput.nativeElement, 'dispatchEvent', [event]);
  }

  onProfileImageChange(event){
    console.log("File ", event);
    const image = event.target.files[0];
    this.ng2ImgMax.resizeImage(image, 125, 125).subscribe(
      result => {
        const uploadedImage = new File([result], result.name);
        this.getImagePreview(uploadedImage);
      },
      error => {
        console.log('😢 Oh no!', error);
      }
    );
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

  ngOnInit() {
    this.pageService.updatePageTitle(this.messageService.get('my_profile'));
    this.points = LearningPointsService.TOTAL_POINTS;
    /* this.userDB.getDatabase().find({
      selector : {
        type : 'completion'
      }
    })
    .then(result => {
      const cnt = result.docs.length;
      this.progress = Math.ceil(cnt * 100/ 500);
      this.changeRef.markForCheck();
    }); */

    /* this.userDB.getChapter_Exam_Knowledge().then(r=>{

    });*/

    /* ChapterListService.events.subscribe(r=>{
      if (r === ChapterListService.EVENT_CHAPTER_EXAM_KNOWLEDGE_UPDATED){
        this.progress = ChapterListService.getChapterExamKnowledge().avarage;
        this.changeRef.markForCheck();
      }
    }); */

    ChapterListService.getChapterExamKnowledge().then((r:any)=>{
      this.progress = r.avarage;
      this.changeRef.markForCheck();
    })
    
  }

  ngOnDestroy(){
    let styleElement = document.getElementById('styles_js');
    styleElement.innerHTML = "";
  }

  updateColor(id){
    let svg = document.getElementById(id);
    if (svg){
      let color = svg.getAttribute('ng-reflect-color');
      if(color === null) color = '#cecece';
      this.addNewStyle(`#${id} path {color:${color} !important; stroke:${color} !important; fill:${color} !important; }`)
      this.changeRef.markForCheck();      
    }
  }

  addNewStyle(newStyle) {
    let styleElement = document.getElementById('styles_js');
    styleElement.appendChild(document.createTextNode(newStyle));
  }

  selectedChapter:number;
  updateChart(c_id:number){
    this.selectedChapter = c_id;
    this.chart_loded = false;
    this.chart_msg = '';

    // this.userDB.getKnowledge().then((kmap:any)=>{
      //   if (kmap !== undefined && kmap.knowledgeMap !== undefined 
      //     && kmap.knowledgeMap[c_id] !== undefined){
      //     let map = kmap.knowledgeMap;
      //     let labels:any = [""];
      //     let xdata = [0];
      //     let xGrade = [0];

      //     let knw:Array<any> = map[c_id].knowledge;
      //     let grd:Array<any> = map[c_id].grade;
      //     knw = knw.slice(knw.length-100, knw.length);
      //     grd = grd.slice(grd.length-100, grd.length);
      //     for (let index:number = 0; index < knw.length; index++) {
      //       labels.push((index+1).toString());
      //       xdata.push(isNaN(knw[index]) || knw[index] == Infinity ? 0 : knw[index]);
      //       xGrade.push(isNaN(grd[index]) || knw[index] == Infinity ? 0 : grd[index]);
      //     }

      //     /* labels.shift();
      //     xdata.shift();
      //     xGrade.shift(); */

      //     /* this.chartLabels = labels;
      //     this.chartData = [{data: xdata, label: 'Marks'}]; */

      //     //setTimeout(()=>{
      //       setTimeout(()=>
      //       {
      //         this.lineChartLabels = labels;
      //         this.changeRef.markForCheck();
      //       }, 50);
      //       //setTimeout(()=>{
      //         this.lineChartData = [
      //           {data: xGrade, label: 'Marks'},
      //           //{data: xdata, label: 'knowledge'}
      //         ];
      //         this.changeRef.markForCheck();
      //       //}, 100);
      //     //});
      //     this.chart_loded = true;
      //   } else {
      //     this.chart_msg = 'පරික්ෂණ දත්ත නොමැත';
      //   }

      //   this.changeRef.markForCheck();
      // }).catch(r=>{
      //   console.log(r);
      //   this.chart_msg = 'පරික්ෂණ දත්ත නොමැත';
      //   this.changeRef.markForCheck();
    // });
    
    this.userDB.getChapterGrades().then((kmap:any)=>{
      if (kmap !== undefined && kmap.chapterknowledgeMap !== undefined 
        && kmap.chapterknowledgeMap[c_id] !== undefined){
        let map = kmap.chapterknowledgeMap;
        let labels:any = [""];
        let xGrade = [0];

        let grd:Array<any> = map[c_id].grade;
        grd = grd.slice(grd.length-100, grd.length);
        for (let index:number = 0; index < grd.length; index++) {
          labels.push((index+1).toString());
          xGrade.push(isNaN(grd[index]) || grd[index] == Infinity ? 0 : grd[index]);
        }

        setTimeout(()=>
        {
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
    }).catch(r=>{
      console.log(r);
      this.chart_msg = this.messageService.get('no_data');
      this.changeRef.markForCheck();
    });

  }

  chartHovered(e){ }
  chartClicked(e){ }


  editProfile(){
    this.logginService.getUser().then((user:User)=>{
      const dialogRef = this.dialog.open(EditDialogComponent, { width: '60%'});
      dialogRef.componentInstance.userName = user.userName;
      dialogRef.componentInstance.fullname = user.fullName;
      dialogRef.componentInstance.email = user.email;
      dialogRef.componentInstance.school = user.school;
      dialogRef.componentInstance.birthday = user.birthday;
      dialogRef.componentInstance.grade = user.grade;
      dialogRef.componentInstance.image = user.image;

      let ds = dialogRef.afterClosed().subscribe(val => {
        this.changeRef.markForCheck();
        ds.unsubscribe();
      });
    });
  }

  logout(){
    this.logginService.logout();
  }

}

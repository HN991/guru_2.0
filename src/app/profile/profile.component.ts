import { Component, OnInit, EventEmitter, Input, Output, OnDestroy } from '@angular/core';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { User, LogginService } from '../services/loggin.service';
import { ChapterListService, Chapter, Unit, Lesson } from '../services/coursedb.service';
import { IconService } from '../services/icon.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter;
  @Input() loaded = false;

  public chartData:Array<any> = [
    {data: [0.2, 0.4, 0.6, 0.7, 0.7, 0.75, 0.5], label: 'Marks'},
    {data: [0.2, 0.2, 0.35, 0.38, 0.4, 0.45, 0.8], label: 'Series B'},
    {data: [0.2, 0.2, 0.35, 0.38, 0.4, 0.45, 0.8], label: 'Series C'},
  ];
  public chartLabels:Array<any> = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
  public chartType:string = 'line';
  public chartOptions:any = {
    responsive: true
  };
  public chartColors:Array<any> = [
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
  public chartLegend:boolean = true;

  chapters;
  user:User;
  constructor(
    private pageService: PageService,
    private iconService: IconService
  ) {
    this.chapters = ChapterListService.AllChapters;

    this.chapters.forEach((element:Chapter) => {
      this.iconService.buildChapterIcon(`chapter_${element.id}`, element.icon);
      setTimeout(()=>{
        this.updateColor(`profile_chapter_${element.id}`);
      });
    });

    LogginService.getUser().then((u:User)=> this.user = u);
  }

  ngOnInit() {
    this.pageService.updatePageTitle('My Profile');
  }

  ngOnDestroy(){
    let styleElement = document.getElementById('styles_js');    
    styleElement.innerHTML = "";
  }

  updateColor(id){
    let svg = document.getElementById(id);
    if (svg !== undefined){
      let color = svg.getAttribute('ng-reflect-color');
      this.addNewStyle(`#${id} /deep/ path {color:${color} !important; stroke:${color} !important; fill:${color} !important; }`)
    }
  }

  addNewStyle(newStyle) {
    let styleElement = document.getElementById('styles_js');
    styleElement.appendChild(document.createTextNode(newStyle));
  }

  updateChart(c_id:number){
    UserdbService.getKnowladge().then(map=>{
      if (map[c_id] != undefined){
        let labels = [];
        let xdata = [];

        let knw:Array<any> = map[c_id].knowladge;
        knw = knw.slice(knw.length-100, knw.length);
        for (var index = 0; index < knw.length; index++) {
          labels.push(index);
          xdata[index] = knw[index];
        }
        
        setTimeout(()=>this.chartLabels = labels);
        setTimeout(()=>this.chartData = [{data: xdata, label: 'Series A'}]);
      }
    })
  }

  chartHovered(e){ }
  chartClicked(e){ }

}

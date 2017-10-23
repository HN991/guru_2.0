import { Component, OnInit, EventEmitter, Input, Output, OnDestroy } from '@angular/core';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { User, LogginService } from '../services/loggin.service';
import { ChapterListService, Chapter, Unit, Lesson } from '../services/coursedb.service';
import { IconService } from '../services/icon.service';
import { flush } from "@angular/core/testing";

import { MdDialog, MdDialogRef } from '@angular/material';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter;
  @Input() loaded = false;
  chart_loded: boolean =false;

  public chartData:Array<any> = [];
  public chartLabels:Array<any> = [];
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
    private iconService: IconService,
    private dialog: MdDialog,
    private userDB: UserdbService
  ) {
    ChapterListService.AllChapters().then((chaps:Chapter[])=>{
      this.chapters = chaps;
      this.chapters.forEach((element:Chapter) => {
        this.iconService.buildChapterIcon(`chapter_${element.id}`, element.icon);
        setTimeout(()=>{
          this.updateColor(`profile_chapter_${element.id}`);
        });
      });
      console.log(this.chapters);
    });
    
    LogginService.getUser()
    .then((u:User)=>
    this.user = u )
    .catch(r=>console.log(r));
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
    this.userDB.getKnowladge().then(map=>{
      if (map[c_id] != undefined){
        let labels = [];
        let xdata = [];

        let knw:Array<any> = map[c_id].knowladge;
        knw = knw.slice(knw.length-100, knw.length);
        for (var index = 0; index < knw.length; index++) {
          labels.push(index);
          xdata[index] = knw[index];
        }

        setTimeout(()=>{
          setTimeout(()=>this.chartLabels = labels);
          setTimeout(()=>this.chartData = [{data: xdata, label: 'Marks'}]);
        });
      }
      this.chart_loded = true;
    }).catch(r=>console.log(r));
  }

  chartHovered(e){ }
  chartClicked(e){ }


  editProfile(){
    LogginService.getUser().then((user:User)=>{
      const dialogRef = this.dialog.open(EditDialogComponent, { width: '60%'});
      dialogRef.componentInstance.userName = user.userName;
      dialogRef.componentInstance.fullname = user.fullName;
      dialogRef.componentInstance.email = user.email;
      dialogRef.componentInstance.school = user.school;
      dialogRef.componentInstance.birthday = user.birthday;
      dialogRef.componentInstance.grade = user.grade;
      dialogRef.componentInstance.image = user.image;

      let ds = dialogRef.afterClosed().subscribe(val => {
        ds.unsubscribe();
      });
    });
  }

  logout(){
    LogginService.logout();
  }

}

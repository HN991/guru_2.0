import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from '../../services/message.service';
import { Common } from 'src/app/services/common';
import { UserService } from 'src/app/services/user.service';
import { WebreqService } from 'src/app/services/webreq.service';

@Component({
  selector: 'app-grade-subject-selection',
  templateUrl: './grade-subject-selection.component.html',
  styleUrls: ['./grade-subject-selection.component.scss']
})
export class GradeSubjectSelectionComponent implements OnInit {

  geades = [6, 7, 8, 9, 10, 11, 12];
  selectedGrade:number;

  defA  = 60;
  defB = 40;

  all_products = [];
  subjects = [];
  selectedSubject:any;
  
  constructor(
    private router: Router,
    private userService: UserService,
    private common: Common,
    public messageService: MessageService,
    private webreq: WebreqService,
  ) { 
  }

  ngAfterViewInit(){
  
  }

  ngOnInit() {

  }

  selectGrade(grade:number){
    this.selectedGrade = grade;

    this.defA = 40;
    this.defB = 60;

    /* this.subjects = [
      ,
      {
        id: 'maths',
        name: this.messageService.get('maths'),
      },
      {
        id: 'sinhala',
        name: this.messageService.get('sinhala'),
      },
      {
        id: 'english',
        name: this.messageService.get('english'),
      },
      {
        id: 'history',
        name: this.messageService.get('history'),
      },
      {
        id: 'geology',
        name: this.messageService.get('geology'),
      }
    ] */

    this.subjects = []
    this.webreq.products({"group": this.selectedGrade}).then((ret:any)=>{
      const data = ret.data;
      data.forEach(element => {
        if (typeof element.meta == "string"){
          try {
            const j = JSON.parse(element.meta);
            this.subjects.push({
              id: j.id,
              name: this.messageService.get(j.id),
            });    
          } catch (error) {
          }
        }

      });
    });

  }

  selectSubject(subject:any){
    this.selectedSubject = subject;
    this.router.navigate(['home', this.selectedGrade, subject.id]);
  }

}

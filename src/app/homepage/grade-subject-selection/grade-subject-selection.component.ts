import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from '../../services/message.service';
import { trigger, transition, animate, style } from '@angular/animations'

@Component({
  selector: 'app-grade-subject-selection',
  templateUrl: './grade-subject-selection.component.html',
  styleUrls: ['./grade-subject-selection.component.scss'],
  animations: [
    trigger('slideInRight', [
      transition(':enter', [
        style({transform: 'translateX(100%)'}),
        animate('200ms ease-in', style({transform: 'translateX(0%)'}))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({transform: 'translateX(-100%)'}))
      ])
    ])
  ]
})
export class GradeSubjectSelectionComponent implements OnInit {

  geades = [6, 7, 8, 9, 10, 11, 12];
  selectedGrade:number;

  defA  = 60;
  defB = 40;

  subjects = [];
  selectedSubject:any;

  constructor(
    private router: Router,
    public messageService: MessageService
  ) { }

  ngOnInit() {

  }

  selectGrade(grade:number){
    this.selectedGrade = grade;

    this.defA = 40;
    this.defB = 60;

    this.subjects = [
      {
        id: 'science',
        name: this.messageService.get('science'),
      },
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
    ]
  }

  selectSubject(subject:any){
    this.selectedSubject = subject;
    this.router.navigate(['home', this.selectedGrade, subject.id]);
  }

}

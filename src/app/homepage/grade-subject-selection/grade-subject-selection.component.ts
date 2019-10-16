import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-grade-subject-selection',
  templateUrl: './grade-subject-selection.component.html',
  styleUrls: ['./grade-subject-selection.component.scss']
})
export class GradeSubjectSelectionComponent implements OnInit {

  geades = [6, 7, 8, 9, 10, 11, 12];
  selectedGrade:number;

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

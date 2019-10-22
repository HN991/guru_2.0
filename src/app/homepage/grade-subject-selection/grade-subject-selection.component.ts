import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {MessageService} from '../../services/message.service';
import {trigger, transition, animate, style} from '@angular/animations';
import {Common} from 'src/app/services/common';
import {UserService} from 'src/app/services/user.service';
import {WebreqService} from 'src/app/services/webreq.service';

@Component({
  selector: 'app-grade-subject-selection',
  templateUrl: './grade-subject-selection.component.html',
  styleUrls: ['./grade-subject-selection.component.scss'],
  animations: [
    trigger('slideInRight', [
      transition(':enter', [
        style({transform: 'translateX(100%)'}),
        animate('200ms 200ms ease-in', style({transform: 'translateX(0%)'}))
      ]),
      transition(':leave', [
        style({transform: 'translateX(0%)'}),
        animate('200ms ease-out', style({transform: 'translateX(100%)'}))
      ]),
    ]),
    trigger('gradesList', [
      transition(':enter', [
        style({opacity: '0'}),
        animate('200ms 300ms ease-in', style({opacity: '1'}))
      ]),
      transition(':leave', [
        style({opacity: '1'}),
        animate('200ms ease-out', style({opacity: '0'}))
      ]),
    ]),
  ]
})
export class GradeSubjectSelectionComponent implements OnInit {

  geades = [6, 7, 8, 9, 10, 11, 12];
  selectedGrade: number;

  isMobile: boolean;

  all_products = [];
  subjects = [];
  selectedSubject: any;

  constructor(private router: Router,
              private userService: UserService,
              private common: Common,
              public messageService: MessageService,
              private webreq: WebreqService,
             ) {
    if (window['isMobile']) this.isMobile = true;
    // this._location.back();
  }

  ngAfterViewInit() {

  }

  ngOnInit() {

  }

  selectGrade(grade: number) {
    this.selectedGrade = grade;

    this.subjects = []
    this.webreq.products({"group": this.selectedGrade}).then((ret: any) => {
      const data = ret.data;
      data.forEach(element => {
        if (typeof element.meta == "string") {
          try {
            const j = JSON.parse(element.meta);
            element.meta = j;
            /* {
              id: j.id,
              product: element.id,
              name: this.messageService.get(j.id),
            } */
            this.subjects.push(element);
          } catch (error) {
          }
        }

      });
    });

  }

  selectSubject(subject: any) {
    this.selectedSubject = subject;
    window['product'] = subject.id;
    window['price'] = subject.price;
    this.router.navigate(['home', this.selectedGrade, subject.meta.id]);
  }

  removeGradeSelecton(){
    this.selectedGrade = undefined;
  }

}

import {Component, OnInit} from '@angular/core';
import {Router, ActivatedRoute, Params} from '@angular/router';
import {MessageService} from '../services/message.service';
import {trigger, transition, animate, style} from '@angular/animations';
import {Common} from 'src/app/services/common';
import {UserService} from 'src/app/services/user.service';
import {WebreqService} from 'src/app/services/webreq.service';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';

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

  //greades = [6, 7, 8, 9, 10, 11, 12];
  greades = [];
  selectedGrade: any;

  isMobile: boolean;

  canGoHome: boolean;
  _tmpgrade;
  _tmpsubject;

  all_products = [];
  subjects = [];
  selectedSubject: any;

  subscriptions = [];

  constructor(private router: Router,
              private route: ActivatedRoute,
              private userService: UserService,
              private common: Common,
              public messageService: MessageService,
              private webreq: WebreqService,
             ) {
    if (Common.variables.isMobile) this.isMobile = true;
    // this._location.back();

    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.selectedGrade = value.grade;
    }));
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  ngAfterViewInit() {

    let data = this.userService.get_settings('product_data');
    if (data) this.processData(data)

    this.webreq.products({}).then((ret: any) => {
      //const data = ret.data;

      this.processData(ret.data)
      /* data.forEach(element => {
        if (typeof element.meta == "string") {
          try {
            const j = JSON.parse(element.meta);
            element.meta = j; //{"subjects":[{"id":"science"},{"id":"maths"},{"id":"english"}]}
            this.greades.push(element);

            if (this.selectedGrade && element.meta.id == this.selectedGrade){
              this.selectGrade(element);
            }
          } catch (error) {
          }
        }

      }); */

      this.userService.set_settings('product_data', ret.data);

    });

    this.canGoHome = (AppDefaultsService.selected_grade || AppDefaultsService.selected_subject) && true;
    
    /* if (AppDefaultsService.selected_subject){
      this._tmpsubject = AppDefaultsService.selected_subject;
      AppDefaultsService.selected_subject = false;
      this.userService.set_settings('last_selected_subject', AppDefaultsService.selected_subject);
    }

    if (AppDefaultsService.selected_grade){
      this._tmpgrade = AppDefaultsService.selected_grade;
      AppDefaultsService.selected_grade = false;
      this.userService.set_settings('last_selected_grade', AppDefaultsService.selected_grade);
    } */

    
  }

  processData(data){
    data.forEach(element => {
      if (typeof element.meta == "string") {
        try {
          const j = JSON.parse(element.meta);
          element.meta = j; //{"subjects":[{"id":"science"},{"id":"maths"},{"id":"english"}]}
          this.greades.push(element);

          if (this.selectedGrade && element.meta.id == this.selectedGrade){
            this.selectGrade(element);
          }
        } catch (error) {
        }
      }

    });
  }

  ngOnInit() {

  }

  selectGrade(grade: any) {
    this.selectedGrade = grade.meta.id;

    AppDefaultsService.selected_grade = this.selectedGrade;
    Common.variables.product = grade.id;
    Common.variables.product_price = grade.price;

    this.userService.set_settings('last_selected_product', grade.id);
    this.userService.set_settings('last_selected_price', grade.price);
    this.userService.set_settings('last_selected_grade', AppDefaultsService.selected_grade);
    this.subjects = grade.meta.subjects;
  }

  selectSubject(subject: any) {
    this.selectedSubject = subject;
    AppDefaultsService.selected_subject = subject.id;
    this.userService.set_settings('last_selected_subject', AppDefaultsService.selected_subject);
    this.router.navigate(['home', this.selectedGrade, subject.id]);
  }

  removeGradeSelecton(){
    this.selectedGrade = undefined;
  }

  home(){
    //AppDefaultsService.selected_grade = this._tmpgrade;
    //this.userService.set_settings('last_selected_grade', AppDefaultsService.selected_grade);
    this.router.navigate(['home', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject]);
  }

}

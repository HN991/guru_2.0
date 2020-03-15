import { Component, OnInit, ChangeDetectionStrategy,
  ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import * as PouchDB from 'pouchdb';
const Pouch: PouchDB.Static = (PouchDB as any).default;

import { MatSnackBar } from '@angular/material';
import { LogginService } from '../../services/loggin.service';
import { PouchDBService } from '../../services/pouchdbservice.service';

import { AlertService } from '../../services/alert/alert.service';
import { MessageService } from '../../services/message.service';

import { environment } from '../../../environments/environment';
import { Common } from 'src/app/services/common';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegisterComponent implements OnInit {
  selectedValue: string;
  unameerr: any = false;
  fnameerr: any = false;
  emailerr: any = false;
  schoolerr: any = false;
  doberr: any = false;
  gradeerr: any = false;
  pwderr: any = false;

  @ViewChild('birthDate', {static: false}) birthDate;

  loader = null;

  constructor(
        private router: Router,
        private changeRef: ChangeDetectorRef,
        public snackBar: MatSnackBar,
        private alertService: AlertService,
        private pdb: PouchDBService,
        private logginService: LogginService,
        public messageService: MessageService
  ) {
    // pdb.databaseName = "_users";
    // pdb.init();
  }

  ngOnInit() {
  }

  fullnameCheck() {
    this.fnameerr = false;
    const test = (<HTMLInputElement>document.getElementById('fname')).value;
    if (test == '') {
      this.fnameerr = MessageService.get('fullname_required');
      if (this.loader) { this.loader.close(); }
    }
    return this.fnameerr;
  }

  usernameCheck() {
    this.unameerr = false;
    const uname = (<HTMLInputElement>document.getElementById('uname')).value.toLowerCase();
    const rx = /[ !@#$%^&*()+\-=\[\]{};':"\\|,.<>\/?]/g;
    if (uname == '') {
      this.unameerr = MessageService.get('username_required');
      if (this.loader) { this.loader.close(); }
    } else if (rx.test(uname)) {
      this.unameerr = MessageService.get('username_error');
      if (this.loader) { this.loader.close(); }
    } else {
      const url = Common.variables.dbUrl + 'userdb-' + this.hexencode(uname);
      const db = new Pouch(url, { skip_setup: true });
      db.info()
      .then(() => {
        this.unameerr = MessageService.get('username_cannot_use');
        if (this.loader) { this.loader.close(); }
      });
    }
  }
  private hexencode(str) {
    let hex, i;
    let result = '';
    for (i = 0; i < str.length; i++) {
        hex = str.charCodeAt(i).toString(16);
        result += (hex).slice(-4);
    }
    return result;
  }


  emailCheck() {
    this.emailerr = false;
    const email = (<HTMLInputElement>document.getElementById('email')).value;
    if (!this.validateEmail(email)) {
      this.emailerr = MessageService.get('email_error');
      if (this.loader) { this.loader.close(); }
    }
    return this.emailerr;
  }

  schoolCheck() {
    this.schoolerr = false;
    const test = (<HTMLInputElement>document.getElementById('school')).value;
    if (test == '') {
      this.schoolerr = MessageService.get('school_required');
      if (this.loader) { this.loader.close(); }
    }
    return this.schoolerr;
  }
  dobCheck() {
    this.doberr = false;
    const test = (<HTMLInputElement>document.getElementById('bday')).value;
    if (test == '') {
      this.doberr = MessageService.get('birthday_required');
      if (this.loader) { this.loader.close(); }
    }

    if (this.birthDate.nativeElement.value === '') {
      this.birthDate.nativeElement.type = 'text';
    } else {
      this.birthDate.nativeElement.type = 'date';
    }
    this.getBirthDatePlaceholder();
    return this.doberr;
  }
  getBirthDatePlaceholder() {
    if (!this.birthDate) {
      return '';
    } else {
      return this.birthDate.nativeElement.value === '' ?
        this.messageService.get('birth_day') + ' * ' : '';
    }
  }
  dobFocus() {
    this.birthDate.nativeElement.type = 'date';
  }

  gradeCheck() {
    this.gradeerr = false;
    const test = (<HTMLInputElement>document.getElementById('grade')).value;

    if (Number(test) < 9 || Number(test) > 13 ) {
       this.gradeerr = MessageService.get('grade_not_matched');
    } else {
      this.selectedValue = test;
    }
    return this.gradeerr;
  }
/*   @ViewChild('grade', {static: false}) txtGrade;
  gradeBlur(){
    console.log(document.activeElement);
    if (this.txtGrade.nativeElement.value === '' && document.activeElement !== this.txtGrade.nativeElement) {
      this.txtGrade.nativeElement.type = "text";
    } else {
      this.txtGrade.nativeElement.type = "number";
    }
  }
  gradeFocus(){
    this.txtGrade.nativeElement.type = "number";
  }
 */
  passCheck() {
    this.pwderr = false;
    const password = (<HTMLInputElement>document.getElementById('password')).value;
    const confirmpassword = (<HTMLInputElement>document.getElementById('confirmpwd')).value;
    if (password !== '' && confirmpassword !== '' && (password.length < 4 || password.length > 8)) {
      this.pwderr = MessageService.get('password_error');
      if (this.loader) { this.loader.close(); }
    } else if (password !== '' && confirmpassword !== '' && password !== confirmpassword) {
      console.log('password is not correct');
      this.pwderr = MessageService.get('password_missmatch');
      if (this.loader) { this.loader.close(); }
    } else if (password == '') {
      this.pwderr = MessageService.get('password_required');
      if (this.loader) { this.loader.close(); }
    } else if (confirmpassword == '') {
      this.pwderr = MessageService.get('retype_password');
      if (this.loader) { this.loader.close(); }
    }
    return this.pwderr;
  }
  setGrade(grade) {
    this.selectedValue = grade;

  }
  register() {
    this.loader = this.alertService.showProgress();
    const uname = (<HTMLInputElement>document.getElementById('uname')).value.toLowerCase();
    const fname = (<HTMLInputElement>document.getElementById('fname')).value;
    const email = (<HTMLInputElement>document.getElementById('email')).value;
    const school = (<HTMLInputElement>document.getElementById('school')).value;
    const dob = (<HTMLInputElement>document.getElementById('bday')).value;
   // let grade = (<HTMLInputElement>document.getElementById("grade")).value;
    const grade = (<HTMLInputElement>document.getElementById('grade')).value;
    const password = (<HTMLInputElement>document.getElementById('password')).value;
    const confirmpassword = (<HTMLInputElement>document.getElementById('confirmpwd')).value;

    this.unameerr = this.fnameerr = this.emailerr = this.schoolerr = this.doberr = this.gradeerr = this.pwderr = false;
    this.fullnameCheck();
    this.usernameCheck();
    this.emailCheck();
    this.schoolCheck();
    this.dobCheck();
    this.gradeCheck();
    this.passCheck();
    console.log(this.selectedValue);
    if (!this.unameerr && !this.fnameerr && !this.emailerr &&
        !this.schoolerr && !this.doberr && !this.gradeerr && !this.pwderr) {

      const registerData: Array<any> = [uname, fname, email, school, dob, grade, password];
      this.logginService.registerUser(registerData).then( data => {
        this.loader.close();
        if (data) {
          const snackBarRef = this.snackBar.open('Registration Successful', 'ok', {
            duration: 3000
          });
          const ss = snackBarRef.afterDismissed().subscribe(() => {
            this.login();
            ss.unsubscribe();
          });
          /* this.alertService.info(MessageService.get('success'),
            MessageService.get('registration_success'), [this.alertService.BTN_OK])
            .then((r)=>{
              this.login();
            }); */
        } else {
          this.unameerr = MessageService.get('username_cannot_use');
        }

      }).catch( error => {
        this.loader.close();
        if (error.status == 404 || error.status == 0 ) {
          this.alertService.info(MessageService.get('error'), MessageService.get('check_internet_connection'), [this.alertService.BTN_OK]);
        } else if (error.status == 409) {
          this.alertService.info(MessageService.get('error'), MessageService.get('username_cannot_use'), [this.alertService.BTN_OK]);
          this.unameerr = MessageService.get('username_cannot_use');
        } else {
          this.alertService.info(MessageService.get('error'), MessageService.get('check_internet_connection'), [this.alertService.BTN_OK]);
        }
        this.changeRef.markForCheck();
        console.log(error);
      });

    }
  }

  login() {
    this.router.navigate(['login'])
  }

  // name:string = '';

  validateEmail(email) {
    const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regex.test(email);
  }

}

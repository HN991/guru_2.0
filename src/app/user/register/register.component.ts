import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import * as PouchDB from 'pouchdb';
import { MdSnackBar } from '@angular/material';
import { LogginService } from '../../services/loggin.service';
import { PouchDBService } from '../../services/pouchdbservice.service';

import { AlertService } from '../../services/alert/alert.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegisterComponent implements OnInit {

  protected serverURL = 'http://52.187.174.120:5984/';

  constructor(
        private router: Router,
        public snackBar: MdSnackBar,
        private pdb: PouchDBService,
        private logginService: LogginService
  ) {
    // pdb.databaseName = "_users";
    // pdb.init();
  }
  selectedValue:string;
  unameerr:any=false;
  fnameerr:any=false;
  emailerr:any=false;
  schoolerr:any=false;
  doberr:any=false;
  gradeerr:any=false;
  pwderr:any=false;

  ngOnInit() {
  }

  fullnameCheck(){
    this.fnameerr = false;
    let test = (<HTMLInputElement>document.getElementById('fname')).value;
    if(test == "") this.fnameerr = "ශිෂ්‍යයාගේ නම අවශ්‍යයි";
    return this.fnameerr;
  }

  usernameCheck() {
    this.unameerr=false;
    let uname = (<HTMLInputElement>document.getElementById("uname")).value.toLowerCase();
    if (uname == ""){
      this.unameerr = "පරිශීලක නම අවශ්‍යයි";
    }else{
      const url =this.serverURL + 'userdb-' + this.hexencode(uname);
      const db = new PouchDB(url, { skip_setup: true });
      db.info()
        .then(() => {
          this.unameerr = "වෙනත් පරිශීලකයෙකු ඔබ බාවිතා කල පරිශීලක නාමයෙන් දැනටමත් ලියාපදිංච ඇත.";
        });

    }
  }
  private hexencode(str){
    let hex, i;
    let result = '';
    for (i=0; i<str.length; i++) {
        hex = str.charCodeAt(i).toString(16);
        result += (hex).slice(-4);
    }
    return result;
  }


  emailCheck(){
    this.emailerr = false;
    let email = (<HTMLInputElement>document.getElementById("email")).value;
    if(!this.validateEmail(email)) this.emailerr = "විද්‍යුත් තැපෑල නිවරදි නොවේ";
    return this.emailerr;
  }

  schoolCheck(){
    this.schoolerr = false;
    let test = (<HTMLInputElement>document.getElementById('school')).value;
    if(test == "") this.schoolerr = "පාසල අවශ්‍යයි";
    return this.schoolerr;
  }

  dobCheck(){
    this.doberr = false;
    let test = (<HTMLInputElement>document.getElementById("bday")).value;
    if(test == "") this.doberr = "උපන්දිනය අවශ්‍යයි";
    return this.doberr;
  }

  gradeCheck(){
    this.gradeerr= false;
    //let test = (<HTMLInputElement>document.getElementById('grade')).value;
    let test =document.getElementById("grade").querySelector(".mat-select-value-text").innerHTML;
    if(test == "") this.gradeerr = "ශ්‍රේණිය අවශ්‍යයි";
    this.selectedValue = test;
    return this.gradeerr;
  }

  passCheck(){
    this.pwderr = false;
    let password = (<HTMLInputElement>document.getElementById("password")).value;
    let confirmpassword = (<HTMLInputElement>document.getElementById("confirmpwd")).value; 
    if (password !== "" && confirmpassword !== "" && password !== confirmpassword){
      console.log("password is not correct");
      this.pwderr = "මුරපද නොගැලපේ";
    }
    return this.pwderr;
  }
  setGrade(grade){
    this.selectedValue=grade;

  }

  loader = null;
  register() {
    this.loader = AlertService.showProgress();
    let uname = (<HTMLInputElement>document.getElementById("uname")).value.toLowerCase();
    let fname = (<HTMLInputElement>document.getElementById("fname")).value;
    let email = (<HTMLInputElement>document.getElementById("email")).value;
    let school = (<HTMLInputElement>document.getElementById("school")).value;
    let dob = (<HTMLInputElement>document.getElementById("bday")).value;
   // let grade = (<HTMLInputElement>document.getElementById("grade")).value;
    let grade =this.selectedValue;
    let password = (<HTMLInputElement>document.getElementById("password")).value;
    let confirmpassword = (<HTMLInputElement>document.getElementById("confirmpwd")).value;

    this.unameerr = this.fnameerr= this.emailerr= this.schoolerr= this.doberr= this.gradeerr= this.pwderr = false;
    this.fullnameCheck();
    this.usernameCheck();
    this.emailCheck();
    this.schoolCheck();
    this.dobCheck();
    this.gradeCheck();
    this.passCheck();
    console.log(this.selectedValue);
    if (!this.unameerr && !this.fnameerr && !this.emailerr &&
        !this.schoolerr && !this.doberr && !this.gradeerr && !this.pwderr){

      let registerData:Array<any> = [uname,fname,email,school,dob,grade,password];
      this.logginService.registerUser(registerData).then( data =>{
        this.loader.close();
        if(data){
          let snackBarRef = this.snackBar.open('Registration Successful', 'ok', {
            duration: 3000
          });
          let ss = snackBarRef.afterDismissed().subscribe(() => {
            this.login();
            ss.unsubscribe();
          });
        } else {
          this.unameerr = "වෙනත් පරිශීලකයෙකු ඔබ බාවිතා කල පරිශීලක නාමයෙන් දැනටමත් ලියාපදිංච ඇත.";
        }
      }).catch( error => {
        this.loader.close();
        if(error.status==404 || error.status==0 ){
          AlertService.info('දෝෂයකි', 'ඔබගේ අන්තර්ජාල සම්බන්ධතාව පරික්ෂා කරන්න.', [AlertService.BTN_OK]);
        }else if(error.status==409){
          AlertService.info('දෝෂයකි', 'වෙනත් පරිශීලකයෙකු ඔබ බාවිතා කල පරිශීලක නාමයෙන් දැනටමත් ලියාපදිංච ඇත.', [AlertService.BTN_OK]);
        }else{
          AlertService.info('දෝෂයකි', 'ඔබගේ අන්තර්ජාල සම්බන්ධතාව පරික්ෂා කරන්න.', [AlertService.BTN_OK]);
        }
        console.log(error);
      });

    }
  }

  login() {
    this.router.navigate(["login"])
  }

  // name:string = '';



  validateEmail(email) {
    var regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regex.test(email);
  }

}

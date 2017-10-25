import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { MdSnackBar } from '@angular/material';
import { LogginService } from '../../services/loggin.service';
import { PouchDBService } from '../../services/pouchdbservice.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  constructor(
        private router: Router,
        public snackBar: MdSnackBar,
        private pdb: PouchDBService,
        private logginService: LogginService
  ) { 
    // pdb.databaseName = "_users";
    // pdb.init();
  }

  unameerr="";
  fnameerr="";
  emailerr="";
  schoolerr="";
  doberr="";
  gradeerr="";
  pwderr = "";

  ngOnInit() {
  }

  register() {
    this.unameerr="";this.fnameerr="";this.emailerr="";this.schoolerr="";this.doberr="";this.gradeerr="";this.pwderr = "";
    let uname = (<HTMLInputElement>document.getElementById("uname")).value;
    let fname = (<HTMLInputElement>document.getElementById("fname")).value; 
    let email = (<HTMLInputElement>document.getElementById("email")).value; 
    let school = (<HTMLInputElement>document.getElementById("school")).value; 
    let dob = (<HTMLInputElement>document.getElementById("bday")).value; 
    let grade = (<HTMLInputElement>document.getElementById("grade")).value; 
    let password = (<HTMLInputElement>document.getElementById("password")).value;
    let confirmpassword = (<HTMLInputElement>document.getElementById("confirmpwd")).value; 

    if(uname == ""){
      console.log("uname is not correct");
      this.unameerr = "Username Required";
    }
    else if(fname == ""){
      console.log("fname is not correct");
      this.fnameerr = "Firstname Required";
    }
    else if(!this.validateEmail(email)){
      console.log("email is not correct");
      this.emailerr = "Incorrect email";
      // (<HTMLInputElement>document.getElementById("email")).style.backgroundColor = "red";
    }
    else if(school == ""){
      console.log("school is not correct");
      this.schoolerr = "School Required";
    }
    else if(dob == ""){
      console.log("dob is not correct");
      this.doberr = "Date of Birth Required";
    }
    else if(grade == ""){
      console.log("grade is not correct");
      this.gradeerr = "Grade Required";
    }
    else if(password != confirmpassword || password == ""){
      // let snackBarRef = this.snackBar.open('Passwords are not match', 'ok', {
      //   duration: 3000
      // });
      console.log("password is not correct");
      this.pwderr = "Password is not match";
    }
    else{
      let registerData:Array<any> = [uname,fname,email,school,dob,grade,password];
      this.logginService.registerUser(registerData).then(data=>{
        if(data){
          let snackBarRef = this.snackBar.open('Registration Successful', 'ok', {
            duration: 3000
          });
          let ss = snackBarRef.afterDismissed().subscribe(() => {
            console.log('The snack-bar was dismissed');
            this.login();
            ss.unsubscribe();
          });
        }
        else{
          this.unameerr = "User already there";
        }
      }).catch(r=>console.log(r));
    }
  }

  login() {
    this.router.navigate(["login"])
  }

  // name:string = ''; 

  eventHandler(event) {
    this.unameerr="";
    let uname = (<HTMLInputElement>document.getElementById("uname")).value;
    console.log(uname);
    this.logginService.validateUsername(uname).then(data=>{
      if(data){
        console.log("True : " + data);
      }
      else{
        console.log("False : " + data);
        this.unameerr = "Username already there";
      }
    }).catch(r=>console.log(r));
  }

  validateEmail(email) {
    var regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regex.test(email);
  } 

}

import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { LogginService } from '../../services/loggin.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  errormsg = '';

  constructor(
    private router: Router
  ) {
  }

  ngOnInit() {
  }

  login(){
    this.errormsg = '';
    let uname = (<HTMLInputElement>document.getElementById("uname")).value;
    let password = (<HTMLInputElement>document.getElementById("password")).value;
    if(uname == ""){
      this.errormsg = "Username required";
    }
    else if(password == ""){
      this.errormsg = "Password required";
    }
    else{
      console.log("User name is : " + uname + " and password : " + password);
      let credentials:Array<any> = [uname,password];
      LogginService.login(credentials).then(data=>{
        if(!data){
          this.errormsg = "Invaid username or password";
        }
      }).catch(r=>console.log(r));
    // LogginService.login(true);
    }
  }

  register(){
    this.router.navigate(['register']);
  }
}

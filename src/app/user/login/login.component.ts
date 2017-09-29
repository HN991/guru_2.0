import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { UserService } from '../../services/user.service';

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
    private router: Router,
    private userService: UserService,
  ) {
    UserService.loginEvent.subscribe((val)=>{
      if (val) this.router.navigate(['home']);
    });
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
      UserService.login(credentials).then(data=>{
        if(!data){
          this.errormsg = "Invaid username or password";
        }
      });
    // UserService.login(true);
    }
  }

  register(){
    this.router.navigate(['register']);
  }
}

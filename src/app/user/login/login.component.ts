import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { LogginService } from '../../services/loggin.service';
import { AlertService } from '../../services/alert.service'
import { UserdbService } from '../../services/userdb.service'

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
    private logginService: LogginService,
    private userDB: UserdbService
  ) {
  }

  ngOnInit() {
  }

  login(){
    let progress = AlertService.showProgress();
    this.errormsg = '';
    let uname = (<HTMLInputElement>document.getElementById("uname")).value;
    let password = (<HTMLInputElement>document.getElementById("password")).value;
    if(uname == ''){
      this.errormsg = 'Username required';
    }
    else if(password == ''){
      this.errormsg = 'Password required';
    }
    else{
      this.logginService.login({username: uname, password: password}).then(data => {
        if (data === 200) {
          this.userDB.init();
          this.router.navigate(['home']);
        }else {
          if (data === 404) {
            this.errormsg = 'Invaid username or password';
          }else if (data === 404) {
            this.errormsg = 'Invaid username or password';
          }
        }
        progress.close();
      }).catch(r => {
        console.log(r);
        progress.close();
      });
    // LogginService.login(true);
    }
  }

  register(){
    this.router.navigate(['register']);
  }
}

import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { LogginService } from '../../services/loggin.service';
import { AlertService } from '../../services/alert/alert.service'

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  errormsg = '';
  checkConnection =true;
  constructor(
    private router: Router,
    private logginService: LogginService,
    private changeRef: ChangeDetectorRef,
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
      progress.close();
    }
    else if(password == ''){
      this.errormsg = 'Password required';
      progress.close();
    }
    else{
      this.logginService.login({username: uname, password: password}).then(data => {
        console.log(data);
        if (data === 200) {
          //this.userDB.init();
          //this.router.navigate(['home']);
        } else {
          if (data === 404) {
            this.errormsg = 'Invaid username or password';
          
            AlertService.info('ජාලය නොමැත', 'අන්තර්ජාලයට සම්බන්ධ විය නොහැක. Guest ලෙස ඔබට ලොග් වීමට අවශ්යද ?', [AlertService.BTN_YES, AlertService.BTN_CANCEL])
            .then(r=>{
              if (r == AlertService.BTN_YES){
                LogginService.loginAsGuest();
              }
            });

          } else if (data === 500) {
            this.errormsg = 'Unknown error';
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
  loginasGuest(){
    LogginService.loginAsGuest();
  }
  register(){
    this.router.navigate(['register']);
  }
}

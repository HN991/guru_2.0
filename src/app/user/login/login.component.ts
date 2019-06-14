import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { LogginService } from '../../services/loggin.service';
import { AlertService } from '../../services/alert/alert.service'
import { MessageService } from '../../services/message.service';
import { CommonUserSettingsService } from '../../services/common-user-settings.service';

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
  hint = '';
  checkConnection = true;

  txtwelcome = window['mainHeaderTxt'];

  constructor(
    private router: Router,
    private logginService: LogginService,
    private changeRef: ChangeDetectorRef,
    public messageService: MessageService
  ) {

  }

  ngOnInit() {
  }

  login() {
    const progress = AlertService.showProgress();
    this.errormsg = '';
    const uname = (<HTMLInputElement>document.getElementById('uname')).value.toLowerCase();
    const password = (<HTMLInputElement>document.getElementById('password')).value;
    if (uname == '' || password == '') {
      this.errormsg = MessageService.get('required_username_password');
      progress.close();
    } else {
      this.logginService.login({username: uname, password: password}).then(data => {
        console.log(data);
        if (data === 200) {
          // this.userDB.init();
          // this.router.navigate(['home']);
          this.errormsg = '';
        } else {
          if (data === 404) {
            this.errormsg = MessageService.get('invaid_username_password');
            AlertService.info(MessageService.get('internet_error'), MessageService.get('ask_guest_login'),
              [AlertService.BTN_YES, AlertService.BTN_CANCEL]
            )
            .then(r => {
              if (r == AlertService.BTN_YES) {
                LogginService.loginAsGuest();
              }
            });

          } else if (data === 500) {
            this.errormsg = MessageService.get('unkown_error');
          }

        }
        this.changeRef.markForCheck();
        progress.close();
      }).catch(r => {
        console.log(r);
        this.errormsg = MessageService.get('check_username_or_password');
        this.changeRef.markForCheck();
        progress.close();
        CommonUserSettingsService.getPasswordHint(uname).then((r: any) => {
          this.hint = r;
          this.changeRef.markForCheck();
        });
      });
    }
  }
  loginasGuest() {
    LogginService.loginAsGuest();
  }
  register() {
    this.router.navigate(['register']);
  }

  showhint() {
    const password = (<HTMLInputElement>document.getElementById('uname')).value;
    CommonUserSettingsService.getPasswordHint(password).then((r: any) => {
      AlertService.info(MessageService.get('pass_hint'), r, [MessageService.get('ok')]);
    }).catch(() => {
      AlertService.error(MessageService.get('error'), MessageService.get('no_hint'));
    })
  }
}

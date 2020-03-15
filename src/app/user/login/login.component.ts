import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { LogginService, User } from '../../services/loggin.service';
import { AlertService } from '../../services/alert/alert.service'
import { MessageService } from '../../services/message.service';
import { CommonUserSettingsService } from '../../services/common-user-settings.service';
import { WebreqService } from '../../services/webreq.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Md5 } from 'ts-md5/dist/md5';
import { UserService } from '../../services/user.service';
import { Common } from 'src/app/services/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent implements OnInit {
  errormsg = '';
  hint = '';
  checkConnection = true;
  
  otpform = false;
  mobile;
  otp;

  returnUrl = '/home'
  
  txtwelcome = window['mainHeaderTxt'];
  
  mobileForm: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public logginService: LogginService,
    private changeRef: ChangeDetectorRef,
    private webreq: WebreqService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private userservice: UserService,
    public messageService: MessageService
  ) {
    this.mobileForm = this.fb.group({
      mobileNumber: ['', [Validators.required, CustomValidator.numberValidator]]
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/home';
  }

  ngOnInit() {
  }

  sendOTP(){
    const loader = this.alertService.showProgress();
    this.errormsg = '';
    this.webreq.login(this.mobile).then((res:any)=>{
      if (res.status){
        this.otpform = true;
      } else {
        this.errormsg = res.msg;
      }
      this.changeRef.markForCheck();
      loader.close();
    }).catch(()=>{
      loader.close();
    });
  }

  loginWithOTP(){
    const loader = this.alertService.showProgress();
    this.logginService._isLogged = false;
    this.errormsg = '';
    this.webreq.otpVerify(this.mobile, this.otp).then((res:any)=>{
      if (res.status){
        this.userservice.set_settings('token', res.data);
        this.webreq.setToken(res.data);

        Common.variables.time = Number(res.msg);

        this.webreq.get_user_settings().then((res:any)=>{
          this.logginService.guruLogin(res);
          this.router.navigateByUrl(this.returnUrl);
        });
        
      } else {
        this.errormsg = res.msg;
      }
      this.changeRef.markForCheck();
      loader.close();
    }).catch(()=>{
      loader.close();
    });
  }

  changeMobile(){
    this.otpform = false;
    this.otp = '';
    this.changeRef.markForCheck();
  }

}


export class CustomValidator {
  // Validates numbers
  static numberValidator(number): any {
    if (number.pristine) {
      return null;
    }
    const NUMBER_REGEXP = /^7|0|(?:\+94)[0-9]{9,10}$/;
    number.markAsTouched();
    if (NUMBER_REGEXP.test(number.value)) {
        return null;
    }
    return {
        invalidNumber: true
    };
  }
}
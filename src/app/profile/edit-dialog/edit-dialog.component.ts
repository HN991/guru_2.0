import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { MatDialogRef } from '@angular/material';
import { LogginService } from '../../services/loggin.service';
import { UserdbService } from '../../services/userdb.service';
import { MessageService } from '../../services/message.service';
import { Ng2ImgMaxService } from 'ng2-img-max';
import { DomSanitizer } from '@angular/platform-browser';
import { CommonUserSettingsService } from '../../services/common-user-settings.service';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditDialogComponent implements OnInit {
  changePasswd = false;
  syncuseronline = false;
  userName;
  fullname;
  email;
  image;
  school;
  birthday;
  grade;
  selectedValue;
  password;
  passhint;

  pwderr: any = '';
  oldpwderr: any = '';
  hinterr: any = '';
  fnameerr: any = '';
  emailerr: any = '';
  schoolerr: any = '';
  doberr: any = '';
  gradeerr: any = '';

  @ViewChild('txtEmail', {static: false}) txtEmail;

isLoggedGuest = false;
unameerr: any;
  constructor(
    public dialogRef: MatDialogRef<EditDialogComponent>,
    private logginService: LogginService,
    private changeRef: ChangeDetectorRef,
    private ng2ImgMax: Ng2ImgMaxService,
    public sanitizer: DomSanitizer,
    private userdbService: UserdbService,
    public messageService: MessageService
  ) {
    this.isLoggedGuest = this.logginService._isLoggedGuest;
  }

  ngOnInit() {
  }

  onProfileImageChange(event) {
    const image = event.target.files[0];
      this.ng2ImgMax.resizeImage(image, 125, 125).subscribe(
        result => {
          const uploadedImage = new File([result], result.name);
          this.getImagePreview(uploadedImage);
          this.changeRef.markForCheck();
        },
        error => {
          console.log('😢 Oh no!', error);
        }
      );
  }

  getImagePreview(file: File) {
    const reader: FileReader = new FileReader();
    const _this = this;
    reader.onload = (e: any) => {
      _this.image = e.target.result;
      _this.changeRef.markForCheck();
    };
    reader.readAsDataURL(file);
  }

  save() {
    this.fullname = (<HTMLInputElement>document.getElementById('fullname')).value;
    this.email = (<HTMLInputElement>document.getElementById('email')).value;
    this.school = (<HTMLInputElement>document.getElementById('school')).value;
    this.birthday = (<HTMLInputElement>document.getElementById('bday')).value;

    if (this.gradeerr == false || this.gradeerr == '') {
      this.grade = (<HTMLInputElement>document.getElementById('grade')).value;
    }
    let uname = this.logginService.userData.userName;
    if (this.isLoggedGuest && this.syncuseronline) {
      uname = (<HTMLInputElement>document.getElementById('uname')).value;
    }

    this.pwderr =  '';
    this.password = false;
    let newpass2 = '';
    let newpass = '';
    if (this.changePasswd) {
      newpass2 = (<HTMLInputElement>document.getElementById('newpass2')).value;
      newpass = (<HTMLInputElement>document.getElementById('newpass')).value;
      this.passhint = (<HTMLInputElement>document.getElementById('hint')).value;
    }
    if (this.syncuseronline) {
      newpass2 = (<HTMLInputElement>document.getElementById('oldpass')).value;
      newpass = (<HTMLInputElement>document.getElementById('newpass')).value;
    }
    if (this.changePasswd || this.syncuseronline) {
      if (newpass2 == '' || newpass == '' || (newpass.length < 4 && newpass.length > 8)) {
        this.pwderr = MessageService.get('password_error');
      } else if (newpass2 === newpass) {
        this.password = newpass;
      } else {
        this.pwderr = MessageService.get('password_missmatch');
      }

      if (this.pwderr == '') { this.finishSave(uname); }
      this.changeRef.markForCheck();
    } else { this.finishSave(uname); }
  }

  finishSave(uname) {
    if (this.fnameerr || this.emailerr || this.gradeerr ) { return; }
    if (this.changePasswd && (this.pwderr || this.oldpwderr || this.hinterr) ) { return; }

    const data = {
      userName: this.userName,
      fullName: this.fullname,
      email: this.email,
      image: this.image,
      school: this.school,
      birthday: this.birthday,
      grade: this.grade,
      password: undefined,
      newPassword: undefined
    }

    CommonUserSettingsService.setPasswordHint(uname, this.passhint);

    if (this.changePasswd && this.password) { data.password = data.newPassword = this.password; }

    if (this.isLoggedGuest && this.syncuseronline) {
      const regData = [];
      regData[0] = uname;
      regData[1] = this.fullname;
      regData[2] = this.email;
      regData[3] = this.school;
      regData[4] = this.birthday;
      regData[5] = this.grade;
      regData[6] = this.password;
      regData[7] = this.image;
      this.logginService.registerUser(regData).then(result => {
        // console.log(result);
        const credentials = [];
        credentials[0] = uname;
        credentials[1] = this.password;
        this.logginService.login(credentials).then(res => {
          //this.userdbService.guestUserSync();
          this.dialogRef.close({success: true, passchanged: this.changePasswd, password: this.password});
        });
      }).catch(result => {
        console.log(result);
        this.dialogRef.close({success: false});
      });
    } else {
      this.logginService.updateUserProfile(data).then(result => {
        this.dialogRef.close({success: true, passchanged: this.changePasswd, password: this.password});
      }).catch(result => {
        this.dialogRef.close({success: false});
      });
    }
  }

  usernameCheck() {
    this.unameerr = false;
    const uname = (<HTMLInputElement>document.getElementById('uname')).value.toLowerCase();
    if (uname == '') {
      this.unameerr = MessageService.get('username_required');
    } else {
      console.log(uname);
      this.logginService.validateUsername(uname).then(data => {
        if (data) {
          console.log('True : ' + data);
        } else {
          console.log('False : ' + data);
          this.unameerr = MessageService.get('username_cannot_use');
        }
      }).catch(r => console.log(r));
    }
  }

  setGrade(grade) {
    this.selectedValue = grade;
  }

  gradeCheck(ev) {
    this.gradeerr = false;
    const test = (<HTMLInputElement>document.getElementById('grade')).value;
   // let test =document.getElementById("grade").querySelector(".mat-select-value-text").innerHTML;

    if (Number(test) < 9 || Number(test) > 13 ) {
       this.gradeerr = MessageService.get('grade_not_matched');
        this.selectedValue = this.grade;
    } else {
      this.gradeerr = '';
      this.selectedValue = test;
    }
    if (test == '') {
     this.gradeerr = MessageService.get('grade_required');
      this.selectedValue = this.grade;
    }
    return this.gradeerr;
  }

  changeEmail(ev) {
    this.email = (<HTMLInputElement>document.getElementById('email')).value;
    this.emailerr = !this.validateEmail(this.email) ? this.messageService.get('email_error') : '';
  }

  changeFullname(ev) {
    this.fullname = (<HTMLInputElement>document.getElementById('fullname')).value;
    this.fnameerr = this.fullname.trim() == '' ? this.messageService.get('fullname_required') : '';
  }

  validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
}

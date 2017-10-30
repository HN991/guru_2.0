import { Component, OnInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { User, LogginService } from '../../services/loggin.service';
import { Ng2ImgMaxService } from 'ng2-img-max';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.scss']
})
export class EditDialogComponent implements OnInit {
  changePasswd = false;

  userName;
  fullname;
  email;
  image;
  school;
  birthday;
  grade;

  pwderr;
  fnameerr;
  emailerr;
  schoolerr;
  doberr;
  gradeerr;
isLoggedGuest:boolean=false;

  constructor(
    public dialogRef: MdDialogRef<EditDialogComponent>,
    private logginService: LogginService,
    private ng2ImgMax: Ng2ImgMaxService,
    public sanitizer: DomSanitizer
  ) { 
    this.isLoggedGuest=LogginService._isLoggedGuest;
  }
  

  ngOnInit() {
  }

  onProfileImageChange(event){
    const image = event.target.files[0];
      this.ng2ImgMax.resizeImage(image, 125, 125).subscribe(
        result => {
          const uploadedImage = new File([result], result.name);
          this.getImagePreview(uploadedImage);
        },
        error => {
          console.log('😢 Oh no!', error);
        }
      );
  }

  getImagePreview(file: File) {
    const reader: FileReader = new FileReader();
    const _this = this;
    reader.onload = (e:any) => {
      _this.image = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  save(){
    this.fullname = (<HTMLInputElement>document.getElementById('fullname')).value; 
    this.email = (<HTMLInputElement>document.getElementById('email')).value; 
    this.school = (<HTMLInputElement>document.getElementById('school')).value; 
    this.birthday = (<HTMLInputElement>document.getElementById('bday')).value; 
    this.grade = (<HTMLInputElement>document.getElementById('grade')).value; 


    let data = {
      userName:this.userName,
      fullName:this.fullname,
      email:this.email,
      image:this.image,
      school:this.school,
      birthday:this.birthday,
      grade:this.grade,
      password: undefined,
      newPassword:undefined
    }

    if(this.changePasswd){
      let oldpass = (<HTMLInputElement>document.getElementById('oldpass')).value;
      let newpass = (<HTMLInputElement>document.getElementById('newpass')).value; 
      if (oldpass !== '' && newpass !== '') {
        if (oldpass == newpass && newpass.length >= 6){
          data.password = newpass;
          data.newPassword = newpass;
        } else {
          this.pwderr = 'password should not equal and at least 6 char need.';
          return false;
        }
      }
    }

    this.logginService.updateUserProfile(data)
    .then(result => {
      this.dialogRef.close();
    })
    .catch(result => {
      this.dialogRef.close();
    });
  }

}

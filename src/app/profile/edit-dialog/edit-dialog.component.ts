import { Component, OnInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { User, LogginService } from '../../services/loggin.service';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.scss']
})
export class EditDialogComponent implements OnInit {

  constructor(public dialogRef: MdDialogRef<EditDialogComponent>) { }
  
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

  ngOnInit() {
  }

  onProfileImageChange(eventObj){
    let profilePicture: HTMLInputElement = <HTMLInputElement> document.getElementById("profilePicture");
    let target: HTMLInputElement = <HTMLInputElement> eventObj.target;
    let files: FileList = target.files;

    let _this = this;
    let reader = new FileReader();
    reader.onload = function (e:any) {
      _this.image = e.target.result;      
    };
    reader.readAsDataURL(files[0]);
  }

  save(){
    this.fullname = (<HTMLInputElement>document.getElementById("fullname")).value; 
    this.email = (<HTMLInputElement>document.getElementById("email")).value; 
    this.school = (<HTMLInputElement>document.getElementById("school")).value; 
    this.birthday = (<HTMLInputElement>document.getElementById("bday")).value; 
    this.grade = (<HTMLInputElement>document.getElementById("grade")).value; 

    let oldpass = (<HTMLInputElement>document.getElementById("oldpass")).value;
    let newpass = (<HTMLInputElement>document.getElementById("newpass")).value; 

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

    if (oldpass !== "" && newpass !== "") {
      if (oldpass !== newpass && newpass.length >= 6){
        data.password = newpass;
        data.newPassword = newpass;
      } else {
        this.pwderr = "New password should not equal to old password and at least 6 char need.";
        return false;
      }
    }

    LogginService.updateUserProfile(data);
  }

}

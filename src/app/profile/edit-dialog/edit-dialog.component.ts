import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule ,MdSelectModule } from '@angular/material';
import { User, LogginService } from '../../services/loggin.service';
import { UserdbService } from '../../services/userdb.service';
import { MessageService } from '../../services/message.service';
import { Ng2ImgMaxService } from 'ng2-img-max';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditDialogComponent implements OnInit {
  changePasswd = false;
  syncuseronline =false;
  userName;
  fullname;
  email;
  image;
  school;
  birthday;
  grade;
  selectedValue;

  pwderr;
  fnameerr;
  emailerr;
  schoolerr;
  doberr;
  gradeerr;
isLoggedGuest:boolean=false;
unameerr:any;
  constructor(
    public dialogRef: MdDialogRef<EditDialogComponent>,
    private logginService: LogginService,
    private changeRef: ChangeDetectorRef,
    private ng2ImgMax: Ng2ImgMaxService,
    public sanitizer: DomSanitizer,
    private userdbService :UserdbService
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
    reader.onload = (e:any) => {
      _this.image = e.target.result;
      _this.changeRef.markForCheck();      
    };
    reader.readAsDataURL(file);
  }

  save(){
    this.fullname = (<HTMLInputElement>document.getElementById('fullname')).value; 
    this.email = (<HTMLInputElement>document.getElementById('email')).value; 
    this.school = (<HTMLInputElement>document.getElementById('school')).value; 
    this.birthday = (<HTMLInputElement>document.getElementById('bday')).value; 
    if(this.gradeerr ==false || this.gradeerr== ""){
      this.grade = (<HTMLInputElement>document.getElementById('grade')).value; 
    }
    let uname ="";
    if(this.isLoggedGuest && this.syncuseronline){
      uname = (<HTMLInputElement>document.getElementById('uname')).value; 
    }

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
      if (oldpass !== '' && newpass !== '' && (newpass.length < 4 || newpass.length > 8)){
        this.pwderr = MessageService.get('password_error');        
      } else if (oldpass !== '' && newpass !== '' && oldpass == newpass){
        data.password = newpass;
        data.newPassword = newpass;
      } else {
        this.pwderr = MessageService.get('password_missmatch');
        return false;
      }
    }
    if(this.isLoggedGuest && this.syncuseronline){ 
      let newpass = (<HTMLInputElement>document.getElementById('newpass')).value; 
      let regData=[];
      regData[0]=uname;
      regData[1]=this.fullname;
      regData[2]=this.email;
      regData[3]=this.school;
      regData[4]=this.birthday;
      regData[5]=this.grade;
      regData[6]=newpass;
      regData[7]=this.image;
      this.logginService.registerUser(regData)
        .then(result=>{
          console.log(result);
          
          let credentials=[];
          credentials[0]=uname;
          credentials[1]=newpass;
          this.logginService.login(credentials).then(res=>{
                this.userdbService.guestUserSync();
                this.dialogRef.close();
          });

        
          ;
        })
        .catch(result=>{
             console.log(result);
             this.dialogRef.close();
        })

    }else{
      this.logginService.updateUserProfile(data)
          .then(result => {
            this.dialogRef.close();
          }) 
          .catch(result => {
          this.dialogRef.close();
           });
    }
  }

  usernameCheck() {
    this.unameerr=false;
    let uname = (<HTMLInputElement>document.getElementById("uname")).value.toLowerCase();
    if (uname == "") 
      this.unameerr = MessageService.get('username_required');
    else {
      console.log(uname);
      this.logginService.validateUsername(uname).then(data=>{
        if(data){
          console.log("True : " + data);
        } else {
          console.log("False : " + data);
          this.unameerr = MessageService.get('username_cannot_use');
        }
      }).catch(r=>console.log(r));
    }
  }

  setGrade(grade){
    this.selectedValue=grade;
  }

  gradeCheck(){
    this.gradeerr= false;
    let test = (<HTMLInputElement>document.getElementById('grade')).value; 
   // let test =document.getElementById("grade").querySelector(".mat-select-value-text").innerHTML;
    
    if(Number(test) < 9 || Number(test) > 13 ){
       this.gradeerr = MessageService.get('grade_not_matched');
        this.selectedValue = this.grade;
    }else{
      this.gradeerr ="";
      this.selectedValue = test;
    }
    if(test == ""){
     this.gradeerr = MessageService.get('grade_required');
      this.selectedValue = this.grade;
    }
    return this.gradeerr;
  }

}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { UserRoutingModule } from './user.routing';
import { MaterialModule }       from '@angular/material';

@NgModule({
  imports: [
    CommonModule,
    UserRoutingModule,
    MaterialModule
  ],
  declarations: [
    LoginComponent
  ],
  entryComponents:[
    LoginComponent
  ]
})
export class UserModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { MaterialModule }       from '@angular/material';
import { RegisterComponent } from './register/register.component';

import { UserLoginRoutingModule, UserRegisterRoutingModule } from './user.routing';

@NgModule({
  imports: [
    CommonModule,
    UserLoginRoutingModule,
    MaterialModule
  ],
  declarations: [
    LoginComponent,
  ],
  entryComponents:[
  ]
})
export class UserModule { }

@NgModule({
  imports: [
    CommonModule,
    UserRegisterRoutingModule,
    MaterialModule
  ],
  declarations: [
    RegisterComponent
  ],
  entryComponents:[
  ]
})
export class UserRegisterModule { }

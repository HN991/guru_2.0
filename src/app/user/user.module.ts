import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { MaterialModule }       from '@angular/material';
import { RegisterComponent } from './register/register.component';
import { PouchDBService } from '../services/pouchdbservice.service';
import { UserService } from '../services/user.service';

import { UserLoginRoutingModule, UserRegisterRoutingModule } from './user.routing';
import { DirectivesModule } from '../directives/directives.module';

@NgModule({
  imports: [
    CommonModule,
    UserLoginRoutingModule,
    MaterialModule,
    DirectivesModule
  ],
  declarations: [
    LoginComponent,
  ],
  entryComponents:[
  ],
  providers: [
    PouchDBService,
    UserService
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
  ],
  providers: [
    PouchDBService,
    UserService
  ]
})
export class UserRegisterModule { }

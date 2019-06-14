import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
// import { MaterialModule } from '@angular/material';
import { RegisterComponent } from './register/register.component';
import { PouchDBService } from '../services/pouchdbservice.service';
import { LogginService } from '../services/loggin.service';
import { CommonUserSettingsService } from '../services/common-user-settings.service';

import { UserLoginRoutingModule, UserRegisterRoutingModule } from './user.routing';
import { DirectivesModule } from '../directives/directives.module';

@NgModule({
  imports: [
    CommonModule,
    UserLoginRoutingModule,
    // MaterialModule,
    DirectivesModule
  ],
  declarations: [
    LoginComponent,
  ],
  entryComponents: [
  ],
  providers: [
    PouchDBService,
    LogginService,
    CommonUserSettingsService,
  ]
})
export class UserModule { }


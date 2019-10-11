import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
// import { MaterialModule } from '@angular/material';
import { PouchDBService } from '../services/pouchdbservice.service';
import { LogginService } from '../services/loggin.service';
import { CommonUserSettingsService } from '../services/common-user-settings.service';
import { FlexLayoutModule } from '@angular/flex-layout';

import { UserLoginRoutingModule } from './user.routing';
import { DirectivesModule } from '../directives/directives.module';

import { MatInputModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatTooltipModule, MatFormFieldModule } from '@angular/material';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    UserLoginRoutingModule,
    // MaterialModule,
    FlexLayoutModule,
    
    MatButtonModule, 
    MatButtonToggleModule, 
    MatTooltipModule,
    MatIconModule, 
    MatInputModule, 
    MatFormFieldModule,

    FormsModule,
    ReactiveFormsModule,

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


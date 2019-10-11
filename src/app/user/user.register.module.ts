import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './register/register.component';
import { PouchDBService } from '../services/pouchdbservice.service';
import { LogginService } from '../services/loggin.service';
import { FlexLayoutModule } from '@angular/flex-layout';

import { UserRegisterRoutingModule } from './user.routing';
import { MatInputModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatTooltipModule, MatFormFieldModule } from '@angular/material';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    UserRegisterRoutingModule,
    // MaterialModule
    FlexLayoutModule,

    MatButtonModule, 
    MatButtonToggleModule, 
    MatTooltipModule,
    MatIconModule, 
    MatInputModule, 
    MatFormFieldModule,

    FormsModule,
    ReactiveFormsModule,

  ],
  declarations: [
    RegisterComponent
  ],
  entryComponents: [
  ],
  providers: [
    PouchDBService,
    LogginService
  ]
})
export class UserRegisterModule { }

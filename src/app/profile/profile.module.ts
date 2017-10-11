import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileRoutingModule }     from './profile-routing.module';
import { ProfileComponent }         from './profile.component';
import { MaterialModule } from '@angular/material';

@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    MaterialModule
  ],
  declarations: [
    ProfileComponent
  ]
})
export class ProfileModule { }

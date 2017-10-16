import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileRoutingModule }     from './profile-routing.module';
import { ProfileComponent }         from './profile.component';
import { MaterialModule } from '@angular/material';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { DirectivesModule } from '../directives/directives.module';


@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    ChartsModule,
    MaterialModule,
    DirectivesModule
  ],
  declarations: [
    ProfileComponent
  ]
})
export class ProfileModule { }

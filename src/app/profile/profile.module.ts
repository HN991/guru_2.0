import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './profile.component';
import { MaterialModule } from '@angular/material';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { DirectivesModule } from '../directives/directives.module';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';

@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    ChartsModule,
    MaterialModule,
    DirectivesModule
  ],
  declarations: [
    ProfileComponent,
    EditDialogComponent
  ],
  entryComponents:[
    EditDialogComponent
  ]
})
export class ProfileModule { }

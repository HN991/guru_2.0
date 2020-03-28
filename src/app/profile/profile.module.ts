import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './profile.component';
import { ChartsModule } from 'ng2-charts';
import { DirectivesModule } from '../directives/directives.module';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { Ng2ImgMaxModule } from 'ng2-img-max';
import { LeaderboardComponent } from './leaderboard/leaderboard.component';
import { AngularSvgIconModule } from 'angular-svg-icon';

import { MatDialogModule, MatFormFieldModule, MatCheckboxModule, MatCardModule, MatIconModule, MatProgressSpinnerModule, MatListModule, MatProgressBarModule, MatButtonModule } from '@angular/material';

import { FlexLayoutModule } from '@angular/flex-layout';

@NgModule({
  imports: [
    CommonModule,
    MatDialogModule,
    ProfileRoutingModule,
    FlexLayoutModule,
    ChartsModule,
    MatListModule, 
    MatIconModule, 
    MatCheckboxModule, 
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatProgressBarModule,
    DirectivesModule,
    AngularSvgIconModule.forRoot(),
    Ng2ImgMaxModule
  ],
  declarations: [
    ProfileComponent,
    EditDialogComponent,
    LeaderboardComponent,
    // CalendarHeatmap
  ],
  entryComponents: [
    EditDialogComponent
  ]
})
export class ProfileModule { }

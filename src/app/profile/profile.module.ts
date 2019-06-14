import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './profile.component';
// import { MaterialModule } from '@angular/material';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { DirectivesModule } from '../directives/directives.module';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { Ng2ImgMaxModule } from 'ng2-img-max';
import { LeaderboardComponent } from './leaderboard/leaderboard.component';
// import { CalendarHeatmap } from 'angular2-calendar-heatmap';

@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    ChartsModule,
    // MaterialModule,
    DirectivesModule,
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

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './profile.component';
// import { MaterialModule } from '@angular/material';
import { ChartsModule } from 'ng2-charts';
import { DirectivesModule } from '../directives/directives.module';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { Ng2ImgMaxModule } from 'ng2-img-max';
import { LeaderboardComponent } from './leaderboard/leaderboard.component';
// import { CalendarHeatmap } from 'angular2-calendar-heatmap';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule, MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule, MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule, MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule, MatProgressBarModule } from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';

@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    FlexLayoutModule,
    ChartsModule,
    // MaterialModule,
      MatDialogModule,
      MatSidenavModule, 
      MatListModule, 
      MatInputModule, 
      MatOptionModule, 
      MatToolbarModule, 
      MatIconModule, 
      MatButtonModule, 
      MatButtonToggleModule, 
      MatGridListModule, 
      MatCheckboxModule, 
      MatCardModule,
      MatTooltipModule,
      MatSelectModule,
      MatExpansionModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatFormFieldModule,
      MatProgressBarModule,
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

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GradeSubjectSelectionComponent } from '../grade-subject-selection/grade-subject-selection.component';
import { SharedModule } from '../components/shared.module';
import { MatDialogModule, MatIconModule, MatFormFieldModule, MatCardModule, MatGridListModule, MatCheckboxModule, MatTooltipModule, MatButtonModule } from '@angular/material';
import { GradeSubjectSelectionRoutingModule } from './grade-subject-selection-routing.module';

@NgModule({
  imports: [
    CommonModule,
    GradeSubjectSelectionRoutingModule,
    SharedModule,
    MatDialogModule, 
    MatIconModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatCardModule,
    MatButtonModule,
    MatGridListModule,
    MatTooltipModule,
  ],
  declarations: [
    GradeSubjectSelectionComponent,
  ],
  providers: [

  ],
  entryComponents: [

  ]
})
  
export class GradeSubjectSelectionModule { }

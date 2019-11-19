import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GradeSubjectSelectionComponent } from './grade-subject-selection.component';

const routes: Routes = [
  // Grade & subject selection
  { path: '', component: GradeSubjectSelectionComponent },
  { path: ':grade', component: GradeSubjectSelectionComponent },
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class GradeSubjectSelectionRoutingModule {}

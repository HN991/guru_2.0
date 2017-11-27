import { NgModule }               from '@angular/core';
import { Routes, RouterModule }   from '@angular/router';

import { QuizComponent }          from './quiz.component';
import { DeactivateGuardService }          from './can-deactivate-guard.service';

const routes: Routes = [
  { path: '', component: QuizComponent,
    canDeactivate: [DeactivateGuardService] },
  { path: ':chapter', component: QuizComponent,
    canDeactivate: [DeactivateGuardService] },
  { path: ':chapter/:unit/:id', component: QuizComponent,
    canDeactivate: [DeactivateGuardService] },
  { path: ':chapter/:unit/:id/:timestamp', component: QuizComponent,
    canDeactivate: [DeactivateGuardService] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuizRoutingModule {}

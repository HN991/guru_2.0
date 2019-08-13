import { NgModule }            from '@angular/core';
import { Routes,
         RouterModule }        from '@angular/router';

import { ViewComponent }        from './view.component';

import { VgFullscreenAPI } from 'videogular2/compiled/core';

const routes: Routes = [
  { path: ':chapter/:unit', component: ViewComponent },
  { path: ':chapter/:unit/:id', component: ViewComponent },
  { path: ':chapter/:unit/:id/:slide', component: ViewComponent },
  { path: ':chapter/:unit/:id/:slide/:timestamp', component: ViewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [VgFullscreenAPI]
})
export class LessonRoutingModule {}

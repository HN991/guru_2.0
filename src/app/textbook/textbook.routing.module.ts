import { NgModule }            from '@angular/core';
import { Routes,
         RouterModule }        from '@angular/router';

import { TextbookComponent }   from './textbook.component';

const routes: Routes = [
  { path: ':chapter/:unit', component: TextbookComponent },
  { path: ':chapter/:unit/:lesson', component: TextbookComponent },
  { path: ':chapter/:unit/:lesson/:page', component: TextbookComponent },
  { path: ':chapter/:unit/:lesson/:page/:timestamp', component: TextbookComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TextbookRoutingModule {}

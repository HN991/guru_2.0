import { NgModule }            from '@angular/core';
import { Routes,
         RouterModule }        from '@angular/router';
         
import { HomeComponent }        from './home.component';
import { InfoComponent }        from './course/course.component';
import { LessoninfoComponent }  from './unit/unit.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: ':id', component: InfoComponent },
  { path: ':chapter/:id', component: LessoninfoComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomepageRoutingModule {}

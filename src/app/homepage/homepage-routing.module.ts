import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './home.component';
import { CourseComponent } from './course/course.component';
import { LessoninfoComponent } from './unit/unit.component';
import { TagsComponent } from '../components/tags/tags.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'tags', component: TagsComponent },
  { path: ':id', component: CourseComponent },
  { path: ':chapter/:id', component: LessoninfoComponent },
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class HomepageRoutingModule {}

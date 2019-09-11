import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './home.component';
import { CourseComponent } from './course/course.component';
import { LessoninfoComponent } from './unit/unit.component';
import { TagsComponent } from '../components/tags/tags.component';
import { SearchComponent } from '../components/search/search.component';
import { BookmarksComponent } from '../components/bookmarks/bookmarks.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'tags', component: TagsComponent },
  { path: 'search', component: SearchComponent },
  { path: 'bookmark', component: BookmarksComponent },
  { path: ':id', component: CourseComponent },
  { path: ':chapter/:id', component: LessoninfoComponent },
  { path: ':chapter/:id/:lesson', component: LessoninfoComponent },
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

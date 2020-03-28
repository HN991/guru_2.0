import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './home.component';
import { CourseComponent } from './course/course.component';
import { LessoninfoComponent } from './unit/unit.component';
//import { TagsComponent } from '../components/tags/tags.component';
import { SearchComponent } from '../components/search/search.component';
//import { BookmarksComponent } from '../components/bookmarks/bookmarks.component';
import { AngularSvgIconModule } from 'angular-svg-icon';

const routes: Routes = [
  
  // Grade & subject selection

  //{ path: 'tags', component: TagsComponent },
  { path: 'search', component: SearchComponent },
  //{ path: 'bookmark', component: BookmarksComponent },
  
  // Home page with selected grade & subject  
  { path: ':g', component: HomeComponent },
  { path: ':g/:s', component: HomeComponent },

  { path: ':g/:s/:chapter', component: LessoninfoComponent },
  { path: ':g/:s/:chapter/:unit', component: LessoninfoComponent },
  { path: ':g/:s/:chapter/:unit/:lesson', component: LessoninfoComponent },
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    AngularSvgIconModule.forRoot(),
  ],
  exports: [
    RouterModule
  ]
})
export class HomepageRoutingModule {}

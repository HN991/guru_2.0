import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';

const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/home',
    pathMatch: 'full',
  },
  { path: 'login'     , loadChildren: () => import('./user/user.module').then(m => m.UserModule) },
  //{ path: 'register'  , loadChildren: () => import('./user/user.register.module').then(m => m.UserRegisterModule)},
    
  { path: 'category'  , loadChildren: () => import('./grade-subject-selection/grade-subject-selection.module').then(m => m.GradeSubjectSelectionModule),
  canActivate: [AuthService]},
  { 
    path: 'home', 
    loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule),
    canActivate: [AuthService]
  },
  { path: 'grade'     , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule),
  canActivate: [AuthService]},
  { path: 'chapter'   , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule),
  canActivate: [AuthService]},
  { path: 'unit'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule),
  canActivate: [AuthService]},
  { path: 'tags'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule),
  canActivate: [AuthService]},
  { path: 'lesson'    , loadChildren: () => import('./lesson/lesson.module').then(m => m.LessonModule),
  canActivate: [AuthService]},
  { path: 'activities', loadChildren: () => import('./lesson/lesson.module').then(m => m.LessonModule),
  canActivate: [AuthService]},
  { path: 'textbook'  , loadChildren: () => import('./textbook/textbook.module').then(m => m.TextbookModule),
  canActivate: [AuthService]},
  { path: 'shortnote' , loadChildren: () => import('./textbook/textbook.module').then(m => m.TextbookModule),
  canActivate: [AuthService]},
  { path: 'quiz'      , loadChildren: () => import('./quiz/quiz.module').then(m => m.QuizModule),
  canActivate: [AuthService]},
  { path: 'notebook'  , loadChildren: () => import('./notebook/notebook/notebook.module').then(m => m.NotebookModule),
  canActivate: [AuthService]},
  { path: 'profile'   , loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule),
  canActivate: [AuthService]}
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

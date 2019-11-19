import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// import { HomeComponent }        from './pages/home/home.component';
// import { ViewComponent }        from './pages/view/view.component';
// import { IntroComponent }                from './intro/intro.component';
// import { LessoninfoComponent }    from './pages/home/lessoninfo/lessoninfo.component';
// import { ProfileComponent }    from './pages/profile/profile.component';

/* const routes: Routes = [
  //{ path: 'login'     , loadChildren: './user/user.module#UserModule'},
  //{ path: 'register'  , loadChildren: './user/user.register.module#UserRegisterModule' },
  { path: 'home'      , loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'chapter'   , loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'unit'      , loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'tags'      , loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'lesson'    , loadChildren: './lesson/lesson.module#LessonModule' },
  { path: 'activities', loadChildren: './lesson/lesson.module#LessonModule' },
  { path: 'textbook'  , loadChildren: './textbook/textbook.module#TextbookModule' },
  { path: 'shortnote' , loadChildren: './textbook/textbook.module#TextbookModule' },
  { path: 'quiz'      , loadChildren: './quiz/quiz.module#QuizModule' },
  { path: 'notebook'  , loadChildren: './notebook/notebook/notebook.module#NotebookModule' },
  { path: 'profile', loadChildren: './profile/profile.module#ProfileModule' }
]; */
const routes: Routes = [
  { path: 'category'  , loadChildren: () => import('./grade-subject-selection/grade-subject-selection.module').then(m => m.GradeSubjectSelectionModule)},
  { path: 'login'     , loadChildren: () => import('./user/user.module').then(m => m.UserModule) },
  //{ path: 'register'  , loadChildren: () => import('./user/user.register.module').then(m => m.UserRegisterModule)},
  { path: 'home'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'grade'     , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'chapter'   , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'unit'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'tags'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'lesson'    , loadChildren: () => import('./lesson/lesson.module').then(m => m.LessonModule)},
  { path: 'activities', loadChildren: () => import('./lesson/lesson.module').then(m => m.LessonModule)},
  { path: 'textbook'  , loadChildren: () => import('./textbook/textbook.module').then(m => m.TextbookModule)},
  { path: 'shortnote' , loadChildren: () => import('./textbook/textbook.module').then(m => m.TextbookModule)},
  { path: 'quiz'      , loadChildren: () => import('./quiz/quiz.module').then(m => m.QuizModule)},
  { path: 'notebook'  , loadChildren: () => import('./notebook/notebook/notebook.module').then(m => m.NotebookModule)},
  { path: 'profile'   , loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule)}
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

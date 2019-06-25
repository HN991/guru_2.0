import { Routes } from '@angular/router';
import { DatatestComponent } from './datatest/datatest.component';

// import { HomeComponent }        from './pages/home/home.component';
// import { ViewComponent }        from './pages/view/view.component';
// import { IntroComponent }                from './intro/intro.component';
// import { LessoninfoComponent }    from './pages/home/lessoninfo/lessoninfo.component';
// import { ProfileComponent }    from './pages/profile/profile.component';

/* export const routes: Routes = [
  { path: 'data'      , component: DatatestComponent },
  { path: 'login'     , loadChildren: () => import('./user/user.module').then(m => m.UserModule)},
  { path: 'register'  , loadChildren: () => import('./user/user.register.module').then(m => m.UserRegisterModule)},
  { path: 'home'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'chapter'   , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'unit'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
  { path: 'lesson'    , loadChildren: () => import('./lesson/lesson.module').then(m => m.LessonModule)},
  { path: 'textbook'  , loadChildren: () => import('./textbook/textbook.module').then(m => m.TextbookModule)},
  { path: 'shortnote' , loadChildren: () => import('./textbook/textbook.module').then(m => m.TextbookModule)},
  { path: 'activities', loadChildren: () => import('./lesson/lesson.module').then(m => m.LessonModule)},
  { path: 'quiz'      , loadChildren: () => import('./quiz/quiz.module').then(m => m.QuizModule)},
  { path: 'notebook'  , loadChildren: () => import('./notebook/notebook/notebook.module').then(m => m.NotebookModule)},
  { path: 'profile', loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule)}
]; */
export const routes: Routes = [
  //{ path: 'login'     , loadChildren: () => import('./user/user.module').then(m => m.UserModule) },
  //{ path: 'register'  , loadChildren: () => import('./user/user.register.module').then(m => m.UserRegisterModule)},
  { path: 'home'      , loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepageModule)},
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

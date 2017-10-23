import { Routes } from '@angular/router';
import { DatatestComponent } from './datatest/datatest.component';

//import { HomeComponent }        from './pages/home/home.component';
//import { ViewComponent }        from './pages/view/view.component';
//import { IntroComponent }                from './intro/intro.component';
//import { LessoninfoComponent }    from './pages/home/lessoninfo/lessoninfo.component';
//import { ProfileComponent }    from './pages/profile/profile.component';

export const routes: Routes = [
  //{ path: ''          , redirectTo: 'login', pathMatch: 'full' },
  { path: ''          , loadChildren: './user/user.module#UserModule', pathMatch: 'full'  },
  { path: 'data'      , component: DatatestComponent },
  { path: 'register'  , loadChildren: './user/user.register.module#UserRegisterModule' },
  { path: 'home'      , loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'chapter'   , loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'unit'      , loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'lesson'    , loadChildren: './lesson/lesson.module#LessonModule' },
  { path: 'textbook'  , loadChildren: './textbook/textbook.module#TextbookModule' },
  { path: 'shortnote' , loadChildren: './textbook/textbook.module#TextbookModule' },
  { path: 'activities', loadChildren: './lesson/lesson.module#LessonModule' },
  { path: 'quiz'      , loadChildren: './quiz/quiz.module#QuizModule' },
  { path: 'notebook'  , loadChildren: './notebook/notebook/notebook.module#NotebookModule' },
  /*{ path: 'chapter/:id', loadChildren: './homepage/homepage.module#HomepageModule#CourseComponent' },
  { path: 'unit/:chapter/:id', loadChildren: './homepage/homepage.module#HomepageModule' },
  { path: 'lesson/:chapter/:unit/:id', loadChildren: './homepage/homepage.module#HomepageModule' },
*/
  { path: 'profile', loadChildren: './profile/profile.module#ProfileModule' }
];

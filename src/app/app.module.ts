import { BrowserModule }        from '@angular/platform-browser';
import { NgModule }             from '@angular/core';
import { FormsModule }          from '@angular/forms';
import { HttpModule }           from '@angular/http';
import { MaterialModule }       from '@angular/material';
import { BrowserAnimationsModule, NoopAnimationsModule } from '@angular/platform-browser/animations'

import { AppComponent }         from './app';

import 'hammerjs';

import { CovalentLayoutModule, CovalentExpansionPanelModule } from '@covalent/core';
import { CovalentHighlightModule } from '@covalent/highlight';

//Components
import { HeaderComponent }      from './components/header/header.component';

//service
import { Script }               from './services/script.service';
import { PageService }               from './services/page.service';
import { DB }                   from './services/db.service';
import { PouchDBService }       from './services/pouchdbservice.service';
import { MCQService }           from './pages/quiz/mcq/services/mcq.service';
import { BookmarkService }      from './components/bookmarks/service/bookmark.service';
import { IconService }           from './services/icon.service';

//Objective components
/*
import { ContentDirective }     from './components/contents';
import { html5Component }       from './components/html5/html5.component';
import { ImageComponent }       from './components/image/image.component';
import { VideoComponent }       from './components/video/video.component';
*/

//Video component
/*import { VgCoreModule }         from 'videogular2/core';
import { VgControlsModule }     from 'videogular2/controls';
import { VgOverlayPlayModule }  from 'videogular2/overlay-play';
import { VgBufferingModule }    from 'videogular2/buffering';*/

import { RouterModule }         from '@angular/router';
import { routes }               from './app.routes';

import { PageDirective }        from './pages/pages';
import { MCQComponent }         from './pages/quiz/mcq/mcq.component';
import { SanitizeHtmlPipe }     from './pages/quiz/mcq/pipes/sanitizehtml.pipe';

/*
//Homepage info component
import { InfoContentDirective } from './pages/home/info';

import { HomeComponent }        from './pages/home/home.component';
import { InfoComponent }        from './pages/home/info/info.component';
import { LessoninfoComponent }  from './pages/home/lessoninfo/lessoninfo.component';
import { ViewComponent }        from './pages/view/view.component';
*/

import { SidebarComponent }     from './components/sidebar/sidebar.component';

//import { TextbookComponent }    from './pages/textbook/textbook.component';
import { QuizComponent }        from './pages/quiz/quiz.component';
import { QuizHeaderComponent }  from './pages/quiz/header/header.component';
import { QuizViewComponent }    from './pages/quiz/view/view.component';
import { QuizResultComponent }  from './pages/quiz/result/result.component';
import { BookmarksComponent }   from './components/bookmarks/bookmarks.component';
import { AddDialogComponent }   from './components/bookmarks/service/add-dialog/add-dialog.component';
import { IntroComponent } from './intro/intro.component';
//import { ProfileComponent }   from './pages/profile/profile.component';
//import { IntroComponent }     from './components/intro/intro.component';


@NgModule(
  {
    imports: [
      RouterModule.forRoot(routes),
      MaterialModule,
      BrowserAnimationsModule,
      NoopAnimationsModule,
      
      CovalentLayoutModule,
      CovalentHighlightModule,
      CovalentExpansionPanelModule,
      
      BrowserModule,
      FormsModule,
      HttpModule,
      /*VgCoreModule,
      VgControlsModule,
      VgOverlayPlayModule,
      VgBufferingModule*/
    ],
    providers: [
      Script, 
      PageService, 
      DB, 
      PouchDBService, 
      MCQService,
      BookmarkService,
      IconService
    ],
    declarations: [
      AppComponent,

      PageDirective,
      //InfoContentDirective,
      //HomeComponent,
      //ViewComponent,
      MCQComponent,

      /*
      ContentDirective,
      html5Component,
      ImageComponent,
      VideoComponent,*/

      HeaderComponent,
      //InfoComponent,
      //LessoninfoComponent,
      SidebarComponent,
      //TextbookComponent,
      QuizComponent,
      QuizHeaderComponent,
      QuizViewComponent,
      QuizResultComponent,
      BookmarksComponent,
      AddDialogComponent,
      SanitizeHtmlPipe,
      IntroComponent,
    ],
    entryComponents: [ 
      //HomeComponent,
      //ViewComponent,
      QuizComponent,
      //InfoComponent,
      //LessoninfoComponent,
       
      /*html5Component, 
      ImageComponent, 
      VideoComponent,
      TextbookComponent,*/
      AddDialogComponent
    ],
    bootstrap: [
      AppComponent,
    ]
  }
)
export class AppModule { }

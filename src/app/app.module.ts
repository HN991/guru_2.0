import { BrowserModule }        from '@angular/platform-browser';
import { NgModule }             from '@angular/core';
import { FormsModule }          from '@angular/forms';
import { HttpModule }           from '@angular/http';
import { MaterialModule }       from '@angular/material';
import { BrowserAnimationsModule, NoopAnimationsModule } from '@angular/platform-browser/animations'

import { AppComponent }         from './app';

import 'hammerjs';

import { CovalentLayoutModule } from '@covalent/core';
import { CovalentCoreModule } from '@covalent/core';
import { CovalentHighlightModule } from '@covalent/highlight';
import { CovalentMarkdownModule } from '@covalent/markdown';
import { CovalentDynamicFormsModule } from '@covalent/dynamic-forms';
import { CovalentHttpModule, IHttpInterceptor } from '@covalent/http';
import { CovalentExpansionPanelModule } from '@covalent/core';

//Components
import { HeaderComponent }      from './components/header/header.component';

//Homepage info component
import { InfoContentDirective } from './pages/home/info';

//service
import { Script }               from './services/script.service';
import { DB }                   from './services/db.service';
import { PouchDBService }       from './services/pouchdbservice.service';
import { MCQService }           from './pages/quiz/mcq/services/mcq.service';
import { BookmarkService }      from './components/bookmarks/service/bookmark.service';

//Objective components
import { ContentDirective }     from './components/contents';
import { html5Component }       from './components/html5/html5.component';
import { ImageComponent }       from './components/image/image.component';
import { VideoComponent }       from './components/video/video.component';

//Video component
import { VgCoreModule }         from 'videogular2/core';
import { VgControlsModule }     from 'videogular2/controls';
import { VgOverlayPlayModule }  from 'videogular2/overlay-play';
import { VgBufferingModule }    from 'videogular2/buffering';

/*import { RouterModule }         from '@angular/router';
import { routes }               from './app.routes';*/

import { PageDirective }        from './pages/pages';
import { HomeComponent }        from './pages/home/home.component';
import { ViewComponent }        from './pages/view/view.component';
import { MCQComponent }         from './pages/quiz/mcq/mcq.component';

import { InfoComponent }        from './pages/home/info/info.component';
import { LessoninfoComponent }  from './pages/home/lessoninfo/lessoninfo.component';
import { SidebarComponent }     from './pages/home/sidebar/sidebar.component';
import { TextbookComponent }    from './pages/textbook/textbook.component';
import { SlideViewComponent }   from './components/slide-view/slide-view.component';
import { QuizComponent }        from './pages/quiz/quiz.component';
import { QuizHeaderComponent }  from './pages/quiz/header/header.component';
import { QuizViewComponent }    from './pages/quiz/view/view.component';
import { QuizResultComponent } from './pages/quiz/result/result.component';
import { BookmarksComponent } from './components/bookmarks/bookmarks.component';
import { AddDialogComponent } from './components/bookmarks/service/add-dialog/add-dialog.component';
import { ProfileComponent } from './pages/profile/profile.component';


@NgModule(
  {
    imports: [
      MaterialModule,
      BrowserAnimationsModule,
      NoopAnimationsModule,
      //RouterModule.forRoot(routes),
      CovalentCoreModule.forRoot(),
      CovalentHttpModule.forRoot(),
      CovalentHighlightModule.forRoot(),
      CovalentMarkdownModule.forRoot(),
      CovalentExpansionPanelModule,

      BrowserModule,
      FormsModule,
      HttpModule,
      VgCoreModule,
      VgControlsModule,
      VgOverlayPlayModule,
      VgBufferingModule,

    ],
    providers: [
      Script, 
      DB, 
      PouchDBService, 
      MCQService,
      BookmarkService
    ],
    declarations: [
      AppComponent,

      PageDirective,
      InfoContentDirective,
      HomeComponent,
      ViewComponent,
      MCQComponent,

      ContentDirective,
      html5Component,
      ImageComponent,
      VideoComponent,

      HeaderComponent,
      InfoComponent,
      LessoninfoComponent,
      SidebarComponent,
      TextbookComponent,
      SlideViewComponent,
      QuizComponent,
      QuizHeaderComponent,
      QuizViewComponent,
      QuizResultComponent,
      BookmarksComponent,
      AddDialogComponent,
      ProfileComponent,
    ],
    entryComponents: [ 
      HomeComponent,
      ViewComponent,
      QuizComponent,
      InfoComponent,
      LessoninfoComponent,
      ProfileComponent,
      
      html5Component, 
      ImageComponent, 
      VideoComponent,
      TextbookComponent,
      AddDialogComponent
    ],
    bootstrap: [
      AppComponent,
    ]
  }
)
export class AppModule { }

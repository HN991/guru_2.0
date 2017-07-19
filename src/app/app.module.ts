import { BrowserModule }        from '@angular/platform-browser';
import { NgModule }             from '@angular/core';
import { FormsModule }          from '@angular/forms';
import { HttpModule }           from '@angular/http';
import { MaterialModule }       from '@angular/material';
import { BrowserAnimationsModule, NoopAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent }         from './app';

import 'hammerjs';

import { CovalentLayoutModule, CovalentExpansionPanelModule } from '@covalent/core';
import { CovalentHighlightModule } from '@covalent/highlight';

//Components
import { HeaderComponent }      from './components/header/header.component';

//service
import { Script }                 from './services/script.service';
import { PageService }            from './services/page.service';
import { DB }                     from './services/db.service';
import { PouchDBService }         from './services/pouchdbservice.service';
import { QuestionBankDBService }  from './services/questionbank.dbservice.service';
import { BookmarkService }        from './components/bookmarks/service/bookmark.service';
import { IconService }            from './services/icon.service';
import { UserService }            from './services/user.service';
import { SoundService }            from './services/sound.service';

import { RouterModule }         from '@angular/router';
import { routes }               from './app.routes';

import { SidebarComponent }     from './components/sidebar/sidebar.component';

import { BookmarksComponent }   from './components/bookmarks/bookmarks.component';
import { AddDialogComponent }   from './components/bookmarks/service/add-dialog/add-dialog.component';
import { IntroComponent }       from './intro/intro.component';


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
    ],
    providers: [
      Script,
      PageService,
      DB,
      PouchDBService,
      QuestionBankDBService,
      BookmarkService,
      IconService,
      UserService,
      SoundService
    ],
    declarations: [
      AppComponent,
      HeaderComponent,
      SidebarComponent,
      BookmarksComponent,
      AddDialogComponent,
      IntroComponent,
    ],
    entryComponents: [
      AddDialogComponent
    ],
    bootstrap: [
      AppComponent,
    ]
  }
)
export class AppModule { }

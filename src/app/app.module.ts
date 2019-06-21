import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// import { MaterialModule } from '@angular/material';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule, MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule, MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule, MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule, MatProgressBarModule, MatChipsModule } from '@angular/material';

import { BrowserAnimationsModule, NoopAnimationsModule } from '@angular/platform-browser/animations';
import { EditorModule } from '@tinymce/tinymce-angular';

import { AppComponent } from './app';

import 'hammerjs';

// Components
import { HeaderComponent } from './components/header/header.component';
import { LeftBarComponent } from './components/left-bar/left-bar.component';

// service
import { Script } from './services/script.service';
import { PageService } from './services/page.service';
import { UserdbService } from './services/userdb.service';
import { QuestionBankDBService } from './services/questionbank.dbservice.service';
import { InteractiveDBService } from './services/interactive.dbservice.service';
import { BookmarkService } from './components/bookmarks/service/bookmark.service';
import { IconService } from './services/icon.service';
import { LogginService } from './services/loggin.service';
import { SoundService } from './services/sound.service';
import { TextbookService } from './services/textbook.service';
import { SharedservicesModule } from './services/sharedservices.module';
import { ChaptersDBService, UnitsDBService, ChapterListService, mainDB } from './services/coursedb.service';
import { AppDefaultsService } from './services/app-defaults.service';
import { AlertService, AlertDialogComponent, AlertProgressComponent } from './services/alert/alert.service';

import { RouterModule } from '@angular/router';
import { routes } from './app.routes';

import { SidebarComponent } from './components/sidebar/sidebar.component';
import { BookmarksComponent } from './components/bookmarks/bookmarks.component';
import { AddDialogComponent } from './components/bookmarks/service/add-dialog/add-dialog.component';
import { DatatestComponent } from './datatest/datatest.component';
import { TagsComponent } from './components/tags/tags.component';
import { TagsAddComponent } from './components/tags/service/tags-add-dialog/tags-add/tags-add.component';
import { TagsService } from './components/tags/service/tags-add-dialog.service';
import { DirectivesModule } from './directives/directives.module';
import { StudenttextbookComponent } from './notebook/studenttextbook/studenttextbook.component';
import { StudenttextbookDBService } from './services/studenttextbook.dbservice.service';
import { PouchDBService } from './services/pouchdbservice.service';

import { OverlayNotpadService } from './services/overlay-notpad.service';
import { LearningPointsService } from './services/learning-points.service';
import { MessageService } from './services/message.service';
import { ItemListComponent } from './components/sidebar/item-list/item-list.component';
import { SearchComponent } from './components/search/search.component';
import { HelpComponent } from './components/help/help.component';
import { GamificationInfoComponent } from './components/gamification-info/gamification-info.component';
import { Common } from './services/common';
import { localDB } from './services/localdb.service';
import { AllLessonsDialogComponent } from './all-lessons-dialog/all-lessons-dialog.component';

@NgModule(
  {
    imports: [
      RouterModule.forRoot(routes,
        { enableTracing: true }
      ),
      SharedservicesModule.forRoot(),
      // MaterialModule,
      BrowserAnimationsModule,
      NoopAnimationsModule,

      MatDialogModule,
      MatSidenavModule,
      MatListModule,
      MatInputModule,
      MatOptionModule,
      MatToolbarModule,
      MatIconModule,
      MatButtonModule,
      MatButtonToggleModule,
      MatGridListModule,
      MatCheckboxModule,
      MatCardModule,
      MatTooltipModule,
      MatSelectModule,
      MatExpansionModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatFormFieldModule,
      MatProgressBarModule,
      MatChipsModule,

      BrowserModule,
      FormsModule,
      HttpClientModule,
      DirectivesModule,
      EditorModule,
    ],
    providers: [
      Script,
      PageService,
      UserdbService,
      QuestionBankDBService,
      BookmarkService,
      TagsService,
      IconService,
      LogginService,
      SoundService,
      mainDB,
      ChaptersDBService,
      ChapterListService,
      UnitsDBService,
      // LessonsDBService,
      InteractiveDBService,
      AppDefaultsService,
      StudenttextbookDBService,
      OverlayNotpadService,
      PouchDBService,
      AlertService,
      LearningPointsService,
      MessageService,
      Common,
      localDB,
    ],
    declarations: [
      AppComponent,
      HeaderComponent,
      SidebarComponent,
      BookmarksComponent,
      AddDialogComponent,
      DatatestComponent,
      TagsComponent,
      TagsAddComponent,
      StudenttextbookComponent,
      AlertDialogComponent,
      AlertProgressComponent,
      ItemListComponent,
      SearchComponent,
      HelpComponent,
      GamificationInfoComponent,
      LeftBarComponent,
      AllLessonsDialogComponent,
    ],
    entryComponents: [
      AddDialogComponent,
      TagsAddComponent,
      StudenttextbookComponent,
      AlertDialogComponent,
      AlertProgressComponent,
      HelpComponent,
      GamificationInfoComponent,
      AllLessonsDialogComponent,
    ],
    bootstrap: [
      AppComponent,
    ]
  }
)
export class AppModule { }

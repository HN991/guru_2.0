import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// import { MaterialModule } from '@angular/material';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule, MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule, MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule, MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule, MatProgressBarModule, MatChipsModule } from '@angular/material';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app';
import { FlexLayoutModule } from '@angular/flex-layout';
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
import { SharedservicesModule } from './services/sharedservices.module';
import { ChaptersDBService, UnitsDBService, ChapterListService, mainDB, mainDBService } from './services/coursedb.service';
import { AppDefaultsService } from './services/app-defaults.service';
import { AlertService, AlertDialogComponent, AlertProgressComponent } from './services/alert/alert.service';

import { RouterModule } from '@angular/router';
import { routes } from './app.routes';

import { SidebarComponent } from './components/sidebar/sidebar.component';
import { AddDialogComponent } from './components/bookmarks/service/add-dialog/add-dialog.component';
import { DatatestComponent } from './datatest/datatest.component';
import { TagsAddComponent } from './components/tags/service/tags-add-dialog/tags-add/tags-add.component';
import { TagsService } from './components/tags/service/tags-add-dialog.service';
import { DirectivesModule } from './directives/directives.module';
import { StudenttextbookDBService } from './services/studenttextbook.dbservice.service';
import { PouchDBService } from './services/pouchdbservice.service';

import { OverlayNotpadService } from './services/overlay-notpad.service';
import { LearningPointsService } from './services/learning-points.service';
import { MessageService } from './services/message.service';
import { ItemListComponent } from './components/sidebar/item-list/item-list.component';
import { HelpComponent } from './components/help/help.component';
import { GamificationInfoComponent } from './components/gamification-info/gamification-info.component';
import { Common } from './services/common';
import { localDBService } from './services/localdb.service';
import { AllLessonsDialogComponent } from './all-lessons-dialog/all-lessons-dialog.component';
import { SharedModule } from './components/shared.module';
import { ActivateService } from './homepage/activate/activate.service';
import { ActivateComponent } from './homepage/activate/activate.component';


@NgModule(
  {
    imports: [
      RouterModule.forRoot(routes,
        { enableTracing: true }
      ),
      SharedservicesModule.forRoot(),
      // MaterialModule,
      BrowserAnimationsModule,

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
      FlexLayoutModule,
      SharedModule,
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
      mainDBService,
      localDBService,
      ActivateService,
    ],
    declarations: [
      AppComponent,
      HeaderComponent,
      SidebarComponent,
      AddDialogComponent,
      DatatestComponent,
      TagsAddComponent,
      AlertDialogComponent,
      AlertProgressComponent,
      ItemListComponent,
      HelpComponent,
      GamificationInfoComponent,
      LeftBarComponent,
      AllLessonsDialogComponent,
      ActivateComponent,
    ],
    entryComponents: [
      AddDialogComponent,
      TagsAddComponent,
      AlertDialogComponent,
      AlertProgressComponent,
      HelpComponent,
      GamificationInfoComponent,
      AllLessonsDialogComponent,
      ActivateComponent,
    ],
    bootstrap: [
      AppComponent,
    ]
  }
)
export class AppModule { }

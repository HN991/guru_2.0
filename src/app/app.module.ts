import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// import { MaterialModule } from '@angular/material';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule,
  MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule,
  MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule,
  MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule, MatProgressBarModule, MatChipsModule } from '@angular/material';

import { RouterModule } from '@angular/router';

import 'hammerjs';
import { FlexLayoutModule } from '@angular/flex-layout';
import { SharedModule } from './components/shared.module';
import { DirectivesModule } from './directives/directives.module';

import { StorageServiceModule } from 'ngx-webstorage-service';

// Components
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { LeftBarComponent } from './components/left-bar/left-bar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { AddDialogComponent } from './components/bookmarks/service/add-dialog/add-dialog.component';
import { TagsAddComponent } from './components/tags/service/tags-add-dialog/tags-add/tags-add.component';
import { ItemListComponent } from './components/sidebar/item-list/item-list.component';
import { HelpComponent } from './components/help/help.component';
import { GamificationInfoComponent } from './components/gamification-info/gamification-info.component';
import { AllLessonsDialogComponent } from './all-lessons-dialog/all-lessons-dialog.component';
import { ActivateComponent } from './homepage/activate/activate.component';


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
//import { TagsService } from './components/tags/service/tags-add-dialog.service';
import { StudenttextbookDBService } from './services/studenttextbook.dbservice.service';
import { PouchDBService } from './services/pouchdbservice.service';
import { OverlayNotpadService } from './services/overlay-notpad.service';
import { LearningPointsService } from './services/learning-points.service';
import { MessageService } from './services/message.service';
import { Common } from './services/common';
import { localDBService } from './services/localdb.service';
import { ActivateService } from './homepage/activate/activate.service';
import { UserService } from './services/user.service';


// Router
import { AppRoutingModule } from './app-routing.module';
import { AuthService } from './services/auth.service';
import { GoogleAnalyticsService } from './services/google-analytics.service';

import { AngularSvgIconModule } from 'angular-svg-icon';


@NgModule(
  {
    imports: [
      AppRoutingModule,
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
      ReactiveFormsModule,
      HttpClientModule,
      DirectivesModule,
      FlexLayoutModule,
      SharedModule,
      StorageServiceModule,

      AngularSvgIconModule.forRoot(),

    ],
    providers: [
      Script,
      PageService,
      UserdbService,
      QuestionBankDBService,
      BookmarkService,
      //TagsService,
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
      UserService,
      ActivateService,
      GoogleAnalyticsService,
      AuthService,
    ],
    declarations: [
      AppComponent,
      HeaderComponent,
      SidebarComponent,
      AddDialogComponent,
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

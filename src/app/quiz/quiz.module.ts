import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';

import {QuizRoutingModule} from './quiz.routing.module';
import {DeactivateGuardService} from './can-deactivate-guard.service';

import {QuizComponent} from './quiz.component';
import {MCQService} from './mcq/services/mcq.service';
import {MCQComponent} from './mcq/mcq.component';
import {SanitizeHtmlPipe} from './sanitizehtml.pipe';
import {QuizHeaderComponent} from './header/header.component';
import {QuizViewComponent} from './view/view.component';
import {ReviewComponent} from './review/review.component';
import {QuizResultComponent} from './result/result.component';
import {FooterComponent} from './footer/footer.component';
import {DialogsModule} from '../lesson/dialogs/dialogs.module';
import {DirectivesModule} from '../directives/directives.module';
import {AdaptiveLearningService} from '../services/adaptive-learning.service';
import { AngularSvgIconModule } from 'angular-svg-icon';

import {
  MatDialogModule,
  MatIconModule,
  MatProgressSpinnerModule,
  MatToolbarModule,
  MatSlideToggleModule,
  MatCardModule,
  MatCheckboxModule,
  MatTooltipModule,
  MatButtonModule,
} from '@angular/material';

@NgModule({
  imports: [
    CommonModule,
    MatDialogModule,
    MatToolbarModule,
    MatIconModule,
    MatCheckboxModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatButtonModule,
    FlexLayoutModule,
    QuizRoutingModule,
    DialogsModule,
    DirectivesModule,
    AngularSvgIconModule.forRoot(),
    MatSlideToggleModule
  ],
  declarations: [
    MCQComponent,
    QuizComponent,
    QuizHeaderComponent,
    QuizViewComponent,
    ReviewComponent,
    QuizResultComponent,
    SanitizeHtmlPipe,
    FooterComponent
  ],
  providers: [
    MCQService,
    AdaptiveLearningService,
    DeactivateGuardService
  ]
})
export class QuizModule {
}


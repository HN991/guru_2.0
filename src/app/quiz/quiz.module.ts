import { NgModule }             from '@angular/core';
import { CommonModule }         from '@angular/common';
import { MaterialModule, MdDialogModule }       from '@angular/material';

import { CovalentPagingModule } from '@covalent/core';

import { QuizRoutingModule }    from './quiz.routing.module';

import { QuizComponent }        from './quiz.component';
import { MCQService }           from './mcq/services/mcq.service';
import { MCQComponent }         from './mcq/mcq.component';
import { SanitizeHtmlPipe }     from './sanitizehtml.pipe';
import { QuizHeaderComponent }  from './header/header.component';
import { QuizViewComponent }    from './view/view.component';
import { ReviewComponent }        from './review/review.component';
import { QuizResultComponent }  from './result/result.component';
import { FooterComponent }      from './footer/footer.component';
import { DialogsModule }        from '../lesson/dialogs/dialogs.module';
import { DirectivesModule } from '../directives/directives.module';
import { AdaptiveLearningService } from '../services/adaptive-learning.service';

@NgModule({
  imports: [
    CommonModule,
    MaterialModule,
    MdDialogModule,
    QuizRoutingModule,
    CovalentPagingModule,
    DialogsModule,
    DirectivesModule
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
    AdaptiveLearningService
  ]
})
export class QuizModule { }

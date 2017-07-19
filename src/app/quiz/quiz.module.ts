import { NgModule }             from '@angular/core';
import { CommonModule }         from '@angular/common';
import { MaterialModule }       from '@angular/material';

import { CovalentPagingModule } from '@covalent/core';

import { QuizRoutingModule }    from './quiz.routing.module';

import { QuizComponent }        from './quiz.component';
import { MCQService }           from './mcq/services/mcq.service';
import { MCQComponent }         from './mcq/mcq.component';
import { SanitizeHtmlPipe }     from './mcq/pipes/sanitizehtml.pipe';
import { QuizHeaderComponent }  from './header/header.component';
import { QuizViewComponent }    from './view/view.component';
import { QuizResultComponent }  from './result/result.component';
import { FooterComponent }      from './footer/footer.component';

import { EndComponent }         from '../lesson/dialogs/end/end.component';

@NgModule({
  imports: [
    CommonModule,
    MaterialModule,
    QuizRoutingModule,
    CovalentPagingModule
  ],
  declarations: [
    MCQComponent,
    QuizComponent,
    QuizHeaderComponent,
    QuizViewComponent,
    QuizResultComponent,
    SanitizeHtmlPipe,
    EndComponent,
    FooterComponent
  ],
  providers: [
    MCQService
  ]
})
export class QuizModule { }

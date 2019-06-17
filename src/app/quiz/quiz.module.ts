import { NgModule, Injectable } from '@angular/core';
import { RouterModule, CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { CommonModule }         from '@angular/common';
// import { MaterialModule }       from '@angular/material';

import { QuizRoutingModule }    from './quiz.routing.module';
import { DeactivateGuardService }    from './can-deactivate-guard.service';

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
import { AlertService } from '../services/alert/alert.service';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule, MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule, MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule, MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule } from '@angular/material';
import { MatProgressBarModule } from '@angular/material';


@NgModule({
  imports: [
    CommonModule,
    // MaterialModule,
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
      
    QuizRoutingModule,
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
    AdaptiveLearningService,
    // QuizComponent,
    DeactivateGuardService
  ]
})
export class QuizModule { }


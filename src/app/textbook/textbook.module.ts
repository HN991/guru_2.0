import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { MaterialModule }       from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';

import { TextbookRoutingModule } from './textbook.routing.module';
import { TextbookComponent }   from './textbook.component';
import { TextbookService }   from '../services/textbook.service';
import { SharedservicesModule }   from '../services/sharedservices.module';
import { DirectivesModule } from '../directives/directives.module';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule, MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule, MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule, MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule, MatProgressBarModule } from '@angular/material';

@NgModule({
  imports: [
    CommonModule,
    FlexLayoutModule,
    SharedservicesModule,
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
    TextbookRoutingModule,
    DirectivesModule,
  ],
  declarations: [
    TextbookComponent
  ],
  providers: [
  ]
})
export class TextbookModule { }

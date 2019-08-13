import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { MaterialModule }       from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';

import { TextbookRoutingModule } from './textbook.routing.module';
import { TextbookComponent }   from './textbook.component';
import { TextbookService }   from '../services/textbook.service';
import { SharedservicesModule }   from '../services/sharedservices.module';
import { DirectivesModule } from '../directives/directives.module';
import { MatButtonToggleModule, MatSelectModule, MatButtonModule, MatOptionModule, MatIconModule, MatProgressSpinnerModule, MatTooltipModule } from '@angular/material';

import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    FlexLayoutModule,
    SharedservicesModule,
    
    MatOptionModule, 
    MatIconModule, 
    MatButtonModule, 
    MatButtonToggleModule, 
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatButtonModule,
      
    TextbookRoutingModule,
    DirectivesModule,
    FormsModule
  ],
  declarations: [
    TextbookComponent
  ],
  providers: [
  ]
})
export class TextbookModule { }

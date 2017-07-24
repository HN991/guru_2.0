import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule }       from '@angular/material';

import { TextbookRoutingModule } from './textbook.routing.module';
import { TextbookComponent }   from './textbook.component';
import { TextbookService }   from '../services/textbook.service';
import { SharedservicesModule }   from '../services/sharedservices.module';

@NgModule({
  imports: [
    CommonModule,
    SharedservicesModule,
    MaterialModule,
    TextbookRoutingModule
  ],
  declarations: [
    TextbookComponent
  ],
  providers:[
  ]
})
export class TextbookModule { }

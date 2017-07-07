import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule }       from '@angular/material';

import { TextbookRoutingModule } from './textbook.routing.module';
import { TextbookComponent }   from './textbook.component';

@NgModule({
  imports: [
    CommonModule,
    MaterialModule,
    TextbookRoutingModule
  ],
  declarations: [
    TextbookComponent
  ]
})
export class TextbookModule { }

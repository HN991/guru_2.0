import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextbookService } from './textbook.service';
import { FlexLayoutModule } from '@angular/flex-layout';

@NgModule({
  imports: [
    CommonModule,
    FlexLayoutModule
  ],
  declarations: []
})
export class SharedservicesModule {
   static forRoot() {
    return {
      ngModule: SharedservicesModule,
      providers: [ TextbookService ]
    }
  }
}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextbookService } from './textbook.service';

@NgModule({
  imports: [
    CommonModule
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

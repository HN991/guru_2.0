import { NgModule }     from '@angular/core';
import { CommonModule } from '@angular/common';
import { EndComponent } from './end/end.component';

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [
    EndComponent
  ],
  exports:[
    EndComponent
  ],
  entryComponents: [
    EndComponent
  ]
})
export class DialogsModule { }

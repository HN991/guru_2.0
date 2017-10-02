import { NgModule }     from '@angular/core';
import { CommonModule } from '@angular/common';
import { EndComponent, EndComponentDialog } from './end/end.component';
import { MaterialModule }       from '@angular/material';
import { DirectivesModule } from '../../directives/directives.module';

@NgModule({
  imports: [
    CommonModule,
    MaterialModule,
    DirectivesModule
  ],
  declarations: [
    EndComponent,
    EndComponentDialog
  ],
  exports:[
    EndComponent,
    EndComponentDialog
  ],
  entryComponents: [
    EndComponentDialog
  ]
})
export class DialogsModule { }

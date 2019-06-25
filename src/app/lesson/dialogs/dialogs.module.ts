import { NgModule }     from '@angular/core';
import { CommonModule } from '@angular/common';
import { EndComponent, EndComponentDialog } from './end/end.component';
import { MatDialogModule } from '@angular/material';
import { DirectivesModule } from '../../directives/directives.module';
import { FlexLayoutModule } from '@angular/flex-layout';

@NgModule({
  imports: [
    CommonModule,
    MatDialogModule,
    FlexLayoutModule,
    DirectivesModule
  ],
  declarations: [
    EndComponent,
    EndComponentDialog
  ],
  exports: [
    EndComponent,
    EndComponentDialog
  ],
  entryComponents: [
    EndComponentDialog
  ]
})
export class DialogsModule { }

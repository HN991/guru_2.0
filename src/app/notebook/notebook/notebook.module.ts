import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotebookComponent } from './notebook.component';
import { NotebookRoutingModule } from './notebook-routing.module';
import { DirectivesModule } from '../../directives/directives.module';
import { MatDialogModule, MatCardModule, MatIconModule, MatButtonModule } from '@angular/material';
import { EditorModule } from '@tinymce/tinymce-angular';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { AngularSvgIconModule } from 'angular-svg-icon';

@NgModule({
  imports: [
    EditorModule,
    CommonModule,
    FlexLayoutModule,
    FormsModule,
    NotebookRoutingModule,
    MatDialogModule,
    MatIconModule, 
    MatButtonModule, 
    MatCardModule,
    AngularSvgIconModule.forRoot(),
    DirectivesModule
  ],
  declarations: [
    NotebookComponent
  ]
})
export class NotebookModule { }



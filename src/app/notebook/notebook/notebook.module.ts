import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NotebookComponent } from './notebook.component';
import { NotebookRoutingModule } from './notebook-routing.module';
// import { MaterialModule } from '@angular/material';
import { DirectivesModule } from '../../directives/directives.module';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule, MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule, MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule, MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule, MatProgressBarModule } from '@angular/material';
import { EditorModule } from '@tinymce/tinymce-angular';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    EditorModule,
    CommonModule,
    FlexLayoutModule,
    FormsModule,
    NotebookRoutingModule,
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
    DirectivesModule
  ],
  declarations: [
    NotebookComponent
  ]
})
export class NotebookModule { }



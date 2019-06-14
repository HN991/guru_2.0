import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NotebookComponent } from './notebook.component';
import { NotebookRoutingModule } from './notebook-routing.module';
// import { MaterialModule } from '@angular/material';
import { DirectivesModule } from '../../directives/directives.module';

@NgModule({
  imports: [
    CommonModule,
    NotebookRoutingModule,
    // MaterialModule,
    DirectivesModule
  ],
  declarations: [
    NotebookComponent
  ]
})
export class NotebookModule { }



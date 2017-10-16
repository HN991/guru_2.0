import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NotebookComponent } from './notebook.component';
import { NotebookRoutingModule } from './notebook-routing.module';

@NgModule({
  imports: [
    CommonModule,
    NotebookRoutingModule
  ],
  declarations: [
    NotebookComponent
  ]
})
export class NotebookModule { }



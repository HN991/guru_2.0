import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotebookComponent } from './notebook.component';
import { MaterialModule } from '@angular/material';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { DirectivesModule } from '../../directives/directives.module';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { User, LogginService } from '../../services/loggin.service';
import { ChapterListService, Chapter, Unit, Lesson } from '../../services/coursedb.service';

@NgModule({
  imports: [
    CommonModule,
    ChartsModule,
    MaterialModule,
    DirectivesModule
  ],
  declarations: [
    NotebookComponent
  ],
  providers: [
    PageService,
    UserdbService,
    LogginService,
    ChapterListService
  ]
})
export class NotebookModule { }

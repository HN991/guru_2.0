import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomepageRoutingModule } from './homepage-routing.module';
import { MaterialModule } from '@angular/material';

import { IconService } from '../services/icon.service';

import { HomeComponent } from './home.component';
import { CourseComponent } from './course/course.component';
import { LessoninfoComponent } from './unit/unit.component';
import { IntroComponent } from './intro/intro.component';

import { CovalentLayoutModule, CovalentExpansionPanelModule } from '@covalent/core';
import { DirectivesModule } from '../directives/directives.module';
//import {ExtraResourcesComponent} from './course/extra-resources/extra-resources.component';

@NgModule({
  imports: [
    CommonModule,
    HomepageRoutingModule,
    CovalentLayoutModule,
    CovalentExpansionPanelModule,
    DirectivesModule,
    MaterialModule
  ],
  declarations: [
    HomeComponent,
    IntroComponent,
    CourseComponent,
    LessoninfoComponent,
   // ExtraResourcesComponent
  ],
  providers: [
    IconService
  ],
  entryComponents: [
    IntroComponent,
  //  ExtraResourcesComponent
  ]
})

export class HomepageModule { }

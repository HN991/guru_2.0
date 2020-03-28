import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomepageRoutingModule } from './homepage-routing.module';
import { FlexLayoutModule } from '@angular/flex-layout';

import { IconService } from '../services/icon.service';

import { HomeComponent } from './home.component';
import { CourseComponent } from './course/course.component';
import { LessoninfoComponent } from './unit/unit.component';
import { IntroComponent } from './intro/intro.component';

import { DirectivesModule } from '../directives/directives.module';
import { ExtraResourcesComponent } from './course/extra-resources/extra-resources.component';
import { ItemComponent } from './course/item/item.component';
import { LessonItemComponent } from './unit/item/item.component';

import { HttpClientModule } from '@angular/common/http';

import { MatDialogModule, MatIconModule, MatFormFieldModule, MatCardModule, MatGridListModule, MatCheckboxModule, MatTooltipModule, MatButtonModule } from '@angular/material';
import { SharedModule } from '../components/shared.module';
import { AngularSvgIconModule } from 'angular-svg-icon';

@NgModule({
  imports: [
    CommonModule,
    HomepageRoutingModule,
    DirectivesModule,
    FlexLayoutModule,
    MatDialogModule, 
    MatIconModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatCardModule,
    MatButtonModule,
    MatGridListModule,
    MatTooltipModule,
    HttpClientModule,
    SharedModule,
    AngularSvgIconModule.forRoot(),
  ],
  declarations: [
    HomeComponent,
    IntroComponent,
    CourseComponent,
    LessoninfoComponent,
    ExtraResourcesComponent,
    ItemComponent,
    LessonItemComponent,
  ],
  providers: [
    IconService,
  ],
  entryComponents: [
    IntroComponent,
    ExtraResourcesComponent,
  ]
})

export class HomepageModule { }

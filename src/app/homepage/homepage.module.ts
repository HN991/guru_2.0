import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomepageRoutingModule } from './homepage-routing.module';
// import { MaterialModule } from '@angular/material';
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
import { ActivateComponent } from './activate/activate.component';
import { ActivateService } from './activate/activate.service';

import { HttpClientModule } from '@angular/common/http';

import { MatInputModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatTooltipModule, MatFormFieldModule, MatCheckboxModule, MatCardModule, MatGridListModule, MatExpansionModule } from '@angular/material';
import { AppModule } from '../app.module';
import { SharedModule } from '../components/shared.module';

@NgModule({
  imports: [
    CommonModule,
    HomepageRoutingModule,
    DirectivesModule,
    // MaterialModule,
    FlexLayoutModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatTooltipModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatCardModule,
    MatGridListModule,
    MatExpansionModule,
    HttpClientModule,
    SharedModule,
  ],
  declarations: [
    HomeComponent,
    IntroComponent,
    CourseComponent,
    LessoninfoComponent,
    ExtraResourcesComponent,
    ItemComponent,
    LessonItemComponent,
    ActivateComponent,
  ],
  providers: [
    IconService,
    ActivateService,
  ],
  entryComponents: [
    IntroComponent,
    ExtraResourcesComponent,
    ActivateComponent,
  ]
})

export class HomepageModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LessonRoutingModule }        from './lesson.routing.module';
import { ViewComponent }        from './view.component';

import { html5Component }       from './html5/html5.component';
import { ImageComponent }       from './image/image.component';
import { VideoComponent }       from './video/video.component';


import { MaterialModule }       from '@angular/material';
import { ContentDirective }     from './contents';

import { VgCoreModule }         from 'videogular2/core';
import { VgControlsModule }     from 'videogular2/controls';
import { VgOverlayPlayModule }  from 'videogular2/overlay-play';
import { VgBufferingModule }    from 'videogular2/buffering';
import { EndComponent }         from './dialogs/end/end.component';

import { AdaptiveLearningService }         from '../services/adaptive-learning.service';

import { McqComponent }         from './activities/mcq/mcq.component';
import { DragAndDropComponent } from './activities/drag-and-drop/drag-and-drop.component';
import { DragulaModule } from 'ng2-dragula';
import { YesNoComponent } from './activities/yes-no/yes-no.component';
import { ActivityEndComponent } from './dialogs/activity-end/activity-end.component';

@NgModule({
  imports: [
    LessonRoutingModule,
    CommonModule,
    MaterialModule,

    VgCoreModule,
    VgControlsModule,
    VgOverlayPlayModule,
    VgBufferingModule,
    DragulaModule,
  ],
  declarations: [
    ContentDirective,
    ViewComponent,
    html5Component,
    ImageComponent,
    VideoComponent,
    EndComponent,
    McqComponent,
    DragAndDropComponent,
    YesNoComponent,
    ActivityEndComponent
  ],
  entryComponents: [
    VideoComponent,
    html5Component,
    ImageComponent,
    EndComponent,
    McqComponent,
    DragAndDropComponent,
    YesNoComponent,
    ActivityEndComponent
  ],
  providers: [
    AdaptiveLearningService,
  ]
})
export class LessonModule { }

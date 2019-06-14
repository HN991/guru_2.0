import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LessonRoutingModule }        from './lesson.routing.module';
import { ViewComponent }        from './view.component';

import { html5Component }       from './html5/html5.component';
import { ImageComponent }       from './image/image.component';
import { VideoComponent }       from './video/video.component';


// import { MaterialModule }       from '@angular/material';
import { ContentDirective }     from './contents';

import { VgCoreModule }         from 'videogular2/core';
import { VgControlsModule }     from 'videogular2/controls';
import { VgOverlayPlayModule }  from 'videogular2/overlay-play';
import { VgBufferingModule }    from 'videogular2/buffering';

import { AdaptiveLearningService }         from '../services/adaptive-learning.service';

import { McqComponent }         from './activities/mcq/mcq.component';
import { DragAndDropComponent } from './activities/drag-and-drop/drag-and-drop.component';
import { DragulaModule } from 'ng2-dragula';
import { YesNoComponent } from './activities/yes-no/yes-no.component';
import { ActivityEndComponent } from './dialogs/activity-end/activity-end.component';

import { DialogsModule } from './dialogs/dialogs.module';
import { InteractiveComponent } from './interactive/interactive.component';
import { YesNoType2Component } from './activities/yes-no-type2/yes-no-type2.component';
import { ShortAnswerComponent } from './activities/short-answer/short-answer.component';

import { DirectivesModule } from '../directives/directives.module';
import { OverlayNotepadComponent } from './overlay-notepad/overlay-notepad.component';

@NgModule({
  imports: [
    LessonRoutingModule,
    CommonModule,
    // MaterialModule,

    VgCoreModule,
    VgControlsModule,
    VgOverlayPlayModule,
    VgBufferingModule,
    DragulaModule,
    DirectivesModule,
    DialogsModule,
  ],
  declarations: [
    ContentDirective,
    ViewComponent,
    html5Component,
    ImageComponent,
    VideoComponent,
    McqComponent,
    DragAndDropComponent,
    YesNoComponent,
    ActivityEndComponent,
    InteractiveComponent,
    YesNoType2Component,
    ShortAnswerComponent,
    OverlayNotepadComponent
  ],
  entryComponents: [
    VideoComponent,
    html5Component,
    ImageComponent,
    McqComponent,
    DragAndDropComponent,
    YesNoComponent,
    ActivityEndComponent,
    InteractiveComponent,
    YesNoType2Component,
    ShortAnswerComponent,
    OverlayNotepadComponent

  ],
  providers: [
    AdaptiveLearningService,
  ]
})
export class LessonModule { }

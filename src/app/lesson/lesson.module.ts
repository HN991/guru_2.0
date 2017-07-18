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
<<<<<<< HEAD
import { DragulaModule } from 'ng2-dragula';
import { YesNoComponent } from './activities/yes-no/yes-no.component';
=======
import { DragulaModule }        from 'ng2-dragula';
import { AcceloComponent }      from './activities/accelo/accelo.component';
import { DeviceMotion }         from '@ionic-native/device-motion';
>>>>>>> bb4fee4a01c07dfe13b559da8e1dda7316d1bb04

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
<<<<<<< HEAD
    YesNoComponent
=======
    AcceloComponent
>>>>>>> bb4fee4a01c07dfe13b559da8e1dda7316d1bb04
  ],
  entryComponents: [
    VideoComponent,
    html5Component,
    ImageComponent,
    EndComponent,
    McqComponent,
    DragAndDropComponent,
<<<<<<< HEAD
    YesNoComponent
=======
    AcceloComponent
>>>>>>> bb4fee4a01c07dfe13b559da8e1dda7316d1bb04
  ],
  providers: [
    AdaptiveLearningService,
    DeviceMotion
  ]
})
export class LessonModule { }

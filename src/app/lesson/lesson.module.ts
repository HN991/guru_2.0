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

@NgModule({
  imports: [
    LessonRoutingModule,
    CommonModule,
    MaterialModule,

    VgCoreModule,
    VgControlsModule,
    VgOverlayPlayModule,
    VgBufferingModule
  ],
  declarations: [
    ContentDirective,
    ViewComponent,
    html5Component,
    ImageComponent,
    VideoComponent
  ],
  entryComponents: [ 
    VideoComponent,
    html5Component,
    ImageComponent,
  ]
})
export class LessonModule { }

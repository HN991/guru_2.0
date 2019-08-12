import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { EditorModule } from '@tinymce/tinymce-angular';

import { LessonRoutingModule }        from './lesson.routing.module';
import { ViewComponent }        from './view.component';

import { html5Component }       from './html5/html5.component';
import { ImageComponent }       from './image/image.component';
import { VideoComponent }       from './video/video.component';

// import { MaterialModule }       from '@angular/material';
import { ContentDirective }     from './contents';

import { VgCoreModule }         from 'videogular2/compiled/core';
import { VgControlsModule }     from 'videogular2/compiled/controls';
import { VgOverlayPlayModule }  from 'videogular2/compiled/overlay-play';
import { VgBufferingModule }    from 'videogular2/compiled/buffering';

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
import { StudenttextbookComponent } from '../notebook/studenttextbook/studenttextbook.component';

import { DirectivesModule } from '../directives/directives.module';
import { OverlayNotepadComponent } from './overlay-notepad/overlay-notepad.component';
import { MatDialogModule, MatSidenavModule, MatListModule, MatInputModule, MatOptionModule, MatToolbarModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatGridListModule, MatCheckboxModule, MatCardModule, MatTooltipModule, MatSelectModule, MatExpansionModule, MatProgressSpinnerModule, MatSnackBarModule, MatFormFieldModule, MatProgressBarModule, MatChipsModule } from '@angular/material';
import { SharedModule } from '../components/shared.module';


@NgModule({
  imports: [
    LessonRoutingModule,
    CommonModule,
    EditorModule,
    FormsModule,
    // MaterialModule,
      MatDialogModule,
      FlexLayoutModule,
      MatSidenavModule,
      MatListModule,
      MatInputModule,
      MatOptionModule,
      MatToolbarModule,
      MatIconModule,
      MatButtonModule,
      MatButtonToggleModule,
      MatGridListModule,
      MatCheckboxModule,
      MatCardModule,
      MatTooltipModule,
      MatSelectModule,
      MatExpansionModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatFormFieldModule,
      MatProgressBarModule,
      MatChipsModule,

    VgCoreModule,
    VgControlsModule,
    VgOverlayPlayModule,
    VgBufferingModule,
    DragulaModule,
    DirectivesModule,
    DialogsModule,
    SharedModule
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
    StudenttextbookComponent,
    OverlayNotepadComponent,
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
    StudenttextbookComponent,
    OverlayNotepadComponent

  ],
  providers: [
    AdaptiveLearningService,
  ]
})
export class LessonModule { }

import { NgModule }            from '@angular/core';
import { Routes,
         RouterModule }        from '@angular/router';

import { ViewComponent }        from './view.component';
import { html5Component }       from './html5/html5.component';
import { ImageComponent }       from './image/image.component';
import { VideoComponent }       from './video/video.component';
import { InteractiveComponent } from './interactive/interactive.component';

import { VgFullscreenAPI } from 'videogular2/compiled/core';

const routes: Routes = [
  { path: ':chapter/:unit', component: ViewComponent },
  { path: ':chapter/:unit/:id', component: ViewComponent },
  { path: ':chapter/:unit/:id/:slide', component: ViewComponent },
  { path: ':chapter/:unit/:id/:slide/:timestamp', component: ViewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [VgFullscreenAPI]
})
export class LessonRoutingModule {}

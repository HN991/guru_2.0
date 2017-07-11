import { NgModule }            from '@angular/core';
import { Routes,
         RouterModule }        from '@angular/router';
         
import { ViewComponent }        from './view.component';
import { html5Component }       from './html5/html5.component';
import { ImageComponent }       from './image/image.component';
import { VideoComponent }       from './video/video.component';

const routes: Routes = [
  { path: ':chapter/:unit/:id', component: ViewComponent },
  { path: ':chapter/:unit/:id/:slide', component: ViewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LessonRoutingModule {}

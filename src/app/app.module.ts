import { BrowserModule }        from '@angular/platform-browser';
import { NgModule }             from '@angular/core';
import { FormsModule }          from '@angular/forms';
import { HttpModule }           from '@angular/http';
import { MaterialModule } from '@angular/material';

import { AppComponent }         from './app';

import 'hammerjs';

import { CovalentLayoutModule } from '@covalent/core';
import { CovalentCoreModule } from '@covalent/core';
import { CovalentHighlightModule } from '@covalent/highlight';
import { CovalentMarkdownModule } from '@covalent/markdown';
import { CovalentDynamicFormsModule } from '@covalent/dynamic-forms';
import { CovalentHttpModule, IHttpInterceptor } from '@covalent/http';
import { CovalentExpansionPanelModule } from '@covalent/core';

//Components
import { HeaderComponent }      from './components/header/header.component';
import { HeaderComponentSettings }      from './components/header/header.component';
import { LessonViewComponent }  from './components/lesson-view/lesson-view.component';

//Homepage info component
import { InfoContentDirective } from './pages/home/info';

//service
import { Script }               from './services/script.service';
import { DB }                   from './services/db.service';

//Objective components
import { ContentDirective }     from './components/contents';
import { html5Component }       from './components/html5/html5.component';
import { ImageComponent }       from './components/image/image.component';
import { VideoComponent }       from './components/video/video.component';

//Video component
import { VgCoreModule }           from 'videogular2/core';
import { VgControlsModule }       from 'videogular2/controls';
import { VgOverlayPlayModule }    from 'videogular2/overlay-play';
import { VgBufferingModule }      from 'videogular2/buffering';

/*import { RouterModule }         from '@angular/router';
import { routes }               from './app.routes';*/

import { PageDirective }        from './pages/pages';
import { HomeComponent }        from './pages/home/home.component';
import { ViewComponent }        from './pages/view/view.component';

import { InfoComponent }        from './pages/home/info/info.component';
import { LessoninfoComponent }  from './pages/home/lessoninfo/lessoninfo.component';
import { AccordionComponent }   from './components/accordion/accordion.component';
import { SidebarComponent }     from './pages/home/sidebar/sidebar.component';



@NgModule(
  {
    imports: [
      MaterialModule,
      //RouterModule.forRoot(routes),
      CovalentCoreModule.forRoot(),
      CovalentHttpModule.forRoot(),
      CovalentHighlightModule.forRoot(),
      CovalentMarkdownModule.forRoot(),
      BrowserModule,
      FormsModule,
      HttpModule,
      VgCoreModule,
      VgControlsModule,
      VgOverlayPlayModule,
      VgBufferingModule,

    ],
    providers: [Script, DB, HeaderComponentSettings],
    declarations: [
      AppComponent,

      PageDirective,
      InfoContentDirective,
      HomeComponent,
      ViewComponent,

      ContentDirective,
      html5Component,
      ImageComponent,
      VideoComponent,

      HeaderComponent,
      LessonViewComponent,
      InfoComponent,
      LessoninfoComponent,
      SidebarComponent,
    ],
    entryComponents: [ 
      HomeComponent,
      ViewComponent,
      InfoComponent,
      LessoninfoComponent,
      
      html5Component, 
      ImageComponent, 
      VideoComponent ],
    bootstrap: [
      AppComponent,
    ]
  }
)
export class AppModule { }

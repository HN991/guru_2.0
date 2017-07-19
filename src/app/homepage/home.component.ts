import { Component, AfterViewInit, ViewChild, Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';

import { Headers, Http }  from '@angular/http';
import { DB }             from '../services/db.service';

import { PageService }    from '../services/page.service';
import { SoundService }   from '../services/sound.service';

import bodymovin          from 'bodymovin';

declare var SVGRect;

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {

  constructor(public http: Http, private db: DB,
    private _componentFactoryResolver: ComponentFactoryResolver,
    private pageService: PageService,
    private soundService: SoundService

  ){
  }

  ngAfterViewInit(){
    this.pageService.updatePageTitle('');

    /*bodymovin.loadAnimation({
      container: document.getElementById('img-instruction'), // the dom element that will contain the animation
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'assets/images/instructions.json' // the path to the animation json
    });*/
  }
}
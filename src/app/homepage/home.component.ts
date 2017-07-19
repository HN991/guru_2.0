import { Component, AfterViewInit, ViewChild, 
         Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';
import { MdDialog, MdDialogRef }        from '@angular/material';

import { Headers, Http }  from '@angular/http';
import { DB }             from '../services/db.service';

import { PageService }    from '../services/page.service';
import { UserService }    from '../services/user.service';
import { SoundService }   from '../services/sound.service';

import { IntroComponent }   from './intro/intro.component';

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
    private dialog: MdDialog,
    private userService: UserService,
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

    if (!this.userService.isLogged) return;

    const dialogRef = this.dialog.open(IntroComponent, {
      height: '70%',
      width: '80%',
    });
    dialogRef.afterClosed().subscribe(val => {
      
    });
  }
}
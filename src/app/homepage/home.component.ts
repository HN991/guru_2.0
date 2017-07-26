import { Component, AfterViewInit, ViewChild, 
         Input, Output, ComponentFactoryResolver, EventEmitter }      from '@angular/core';
import { MdDialog, MdDialogRef }        from '@angular/material';

import { Headers, Http }  from '@angular/http';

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

  constructor(public http: Http, 
    private _componentFactoryResolver: ComponentFactoryResolver,
    private pageService: PageService,
    private dialog: MdDialog,
    private userService: UserService,
    private soundService: SoundService
  ){
  }

  view:boolean;

  subscriptions = [];

  ngAfterViewInit(){
    this.pageService.updatePageTitle('');
    this.subscriptions.push(this.pageService.common.subscribe((e)=>{
      if (e == 'switchView') this.view = !this.view; 
    }))

    if (!this.userService.isLogged) return;

    if (!window['firsttime'])
    setTimeout(()=>{
      let dialogRef = this.dialog.open(IntroComponent, {
        width: '80%',
      });
      window['firsttime'] = true;
      /*dialogRef.afterClosed().subscribe(val => {
      });*/
    });
  }

  ngOnDestroy(){
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }
}
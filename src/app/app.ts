import { Component, NgZone, ComponentFactoryResolver, ViewChild, 
    AfterViewInit, AfterViewChecked, OnChanges, OnInit } from '@angular/core';
//import { Router }               from '@angular/router';
import { DB }                   from './services/db.service';

import { HomeComponent }        from './pages/home/home.component';
import { ViewComponent }        from './pages/view/view.component';

import { PageDirective, PageComponentInterface, PageItem }  from './pages/pages';

import { MdIconRegistry } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit, AfterViewInit, AfterViewChecked {
  private messages = [];
  private headerData = {view:false};
  sources:Array<Object>;

  private style:any = {
    body:{
      height:0
    }
  };
  
  constructor(private _componentFactoryResolver: ComponentFactoryResolver,
        private zone:NgZone, private db:DB,
        iconRegistry: MdIconRegistry, sanitizer: DomSanitizer){ //, private router:Router

    iconRegistry.addSvgIcon( 'quiz', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/quiz.svg'));
    iconRegistry.addSvgIcon( 'lesson', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/lesson.svg'));
    iconRegistry.addSvgIcon( 'shortnote', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/shortnote.svg'));
    iconRegistry.addSvgIcon( 'textbook', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/textbook.svg'));
    iconRegistry.addSvgIcon( 'activity', sanitizer.bypassSecurityTrustResourceUrl('./assets/icons/activity.svg'));
  }

  ngOnChanges() {
      let head = document.getElementById("st-header");
      let body = document.getElementById("body");
      let foot = document.getElementById("foot");

      let B = document.body,
          H = document.documentElement,
          height = Math.max( B.scrollHeight, B.offsetHeight,H.clientHeight, H.scrollHeight, H.offsetHeight );

      this.style.body.height = (height-head.offsetHeight-foot.offsetHeight) + "px";

      console.log(this.style.body.height);
  }

  ngOnInit() {
  }

  ngAfterViewChecked() {
  }

  headerCallBack(ev){
    this.handleViews(["home"]);
  }

  handleViews(data){
    if (data[0]=="view"){
      let page = this.loadComponent(new PageItem(ViewComponent, data[1]));
      page.callBack.subscribe((_data:Object)=>{
        
      });
    }  
    //Else Home page
    else if (data[0]=="home") {
      let home = this.loadComponent(new PageItem(HomeComponent, {}));
      home.callBack.subscribe((_data:Object)=>{
        this.handleViews(_data);
      });
    }
    this.headerData.view = data[0];
  }

  @ViewChild(PageDirective) ContetnHost: PageDirective;
  loadComponent(item:PageItem) {
    let componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    let viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    let componentRef = viewContainerRef.createComponent(componentFactory);
    let ref:any = (<PageComponentInterface>componentRef.instance);
    ref.data = item.data;
    return ref;
  }
  

  //Message Recever function
  ngAfterViewInit() {
    setTimeout(() => {
      this.handleViews(["home"]);
      this.ngOnChanges();
    }, 1);
    
    //Registering messageing service
    console.log('Registering messageing service');
    window['messageHandler'] = {
      zone: this.zone, 
      componentFn: (value) => this.send(value), 
      component: this
    };
    window['comp'] = this;

    //Injecting messageReceverJS
    let script = document.createElement('script');
    script.innerHTML = "function sendToApp(data){window['messageHandler'].zone.run(() => {window['messageHandler'].component.send(data);})}";
    document.getElementsByTagName('head')[0].appendChild(script);
  }
  send(value) {
      console.log('calledFromOutside ' + value);
      this.messages.push({"text":value});
  }

}

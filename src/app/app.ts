import { Component, NgZone, ComponentFactoryResolver, ViewChild, 
    AfterViewInit, AfterViewChecked, OnChanges, OnInit } from '@angular/core';
//import { Router }               from '@angular/router';
import { DB }                   from './services/db.service';

import { HomeComponent }        from './pages/home/home.component';
import { ViewComponent }        from './pages/view/view.component';

import { PageDirective, PageComponentInterface, PageItem }  from './pages/pages';

import { HeaderComponentSettings }      from './components/header/header.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit, AfterViewInit, AfterViewChecked {
  buttons:any = [];
  private messages = [];
  sources:Array<Object>;
  
  constructor(private _componentFactoryResolver: ComponentFactoryResolver,
        private zone:NgZone, private db:DB, private hcs:HeaderComponentSettings){ //, private router:Router
  }

  ngOnChanges() {
    //this.hcs.updateSettings("showBack", false);
  }

  ngOnInit() {

  }

  ngAfterViewChecked() {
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
    setTimeout(() => {this.handleViews(["home"]);}, 1);
    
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

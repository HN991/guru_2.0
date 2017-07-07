import { Injectable, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { Observable, Subscription } from 'rxjs';

@Injectable()
export class PageService {
  private _currentPage:string = "";
  private _pagedata:string[] = [];
  @Output() route: EventEmitter<string> = new EventEmitter();

  constructor(
    private router: Router) { 
     router.events.subscribe(data=>{
      if (data instanceof NavigationEnd){
        console.log(data);
        this._currentPage = data.url.substr(1, data.url.indexOf("/",1)-1);
        this._pagedata = data.url.substr(1).split("/");
        this.route.next(this._currentPage);
      }
    });
  }

  getCurrentPage(){
    return this._currentPage;
  }

  getCurrentPageData(){
    return this._pagedata;
  }

  /*subscribe(next): Subscription{
    return new Subscription()
  }*/

}

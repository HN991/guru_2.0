import { Injectable, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { Observable, Subscription } from 'rxjs';

@Injectable()
export class PageService {
  private _currentPage = '';
  private _currentPageURL = '';
  private _pagedata: string[] = [];
  @Output() route: EventEmitter<string> = new EventEmitter();
  @Output() pageTitle: EventEmitter<string> = new EventEmitter();
  @Output() pageTitleBreadCrumb: EventEmitter<string> = new EventEmitter();
  @Output() common: EventEmitter<any> = new EventEmitter();

  private _isFullscreen: boolean;
  @Output() fullscreen: EventEmitter<boolean> = new EventEmitter();

  private _state: string;

  constructor(private router: Router) {
    router.events.subscribe(data => {
      if (data instanceof NavigationEnd) {
        console.log(data);
        const url = data.urlAfterRedirects ? data.urlAfterRedirects : data.url;
        this._currentPageURL = url;
        let i = url.indexOf('/', 1);
        i = i > 0 ? i - 1 : url.length;
        this._currentPage = url.substr(1, i);
        this._pagedata = url.substr(1).split('/');
        this.route.emit(this._currentPage);
      }
    });
  }

  setState(val) {
    this._state = val;
  }

  getState() {
    return this._state;
  }

  getURL() {
    return this._currentPageURL;
  }

  setFullscreen(val) {
    this._isFullscreen = val;
    this.fullscreen.next(val);
  }

  isFullscreen() {
    return this._isFullscreen;
  }

  getCurrentPage() {
    return this._currentPage;
  }

  getCurrentPageData() {
    return this._pagedata;
  }

  updatePageTitle(title: string) {
    this.pageTitle.emit(title);
  }

  updatePageBreadCrumb(items: any[]) {
    this.pageTitleBreadCrumb.emit(JSON.stringify(items));
  }

  /*subscribe(next): Subscription{
    return new Subscription()
  }*/

}

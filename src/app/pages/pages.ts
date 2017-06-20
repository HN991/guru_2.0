import { Directive, ViewContainerRef, Component, Type, EventEmitter } from '@angular/core';

@Directive({
  selector: '[app-router-outlet]',
})

export class PageDirective {
  constructor(public viewContainerRef: ViewContainerRef) { }
}

export interface PageComponentInterface {
  data: any;
  callBack:EventEmitter<Object>;
}

export class PageItem {
  constructor(public component: Type<any>, public data: any) {}
}

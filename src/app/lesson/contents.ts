import { Component, Type, Directive, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[content-host]',
})
export class ContentDirective {
  constructor(public viewContainerRef: ViewContainerRef) { }
}

export interface ContentComponentInterface {
  data: any;

  // getBookMark():any;
}

export class ContentItem {
  constructor(public component: Type<any>, public data: any) {}
}

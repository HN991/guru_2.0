import { Directive, ViewContainerRef, Component, Type, EventEmitter } from '@angular/core';

@Directive({
  selector: '[info-content-host]',
})
export class InfoContentDirective {
  constructor(public viewContainerRef: ViewContainerRef) { }
}

export interface InfoContentComponentInterface {
  data: any;
  callBack:EventEmitter<Object>;
}

export class InfoContentItem {
  constructor(public component: Type<any>, public data: any) {}
}

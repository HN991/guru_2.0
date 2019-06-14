import { Injectable, EventEmitter } from '@angular/core';

@Injectable()
export class OverlayNotpadService {



  event: EventEmitter<boolean> = new EventEmitter();

  constructor() { }


  trigger(val: boolean) {
    this.event.emit(val);
  }
}

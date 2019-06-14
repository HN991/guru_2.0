import { Injectable, EventEmitter } from '@angular/core';

@Injectable()
export class TextbookService {

  onColorChange: EventEmitter<string> = new EventEmitter();
  event: EventEmitter<string> = new EventEmitter();

  constructor() { }

  setColor(color) {
    this.onColorChange.emit(color);
  }

  trigger(ev) {
    this.event.emit(ev);
  }

}

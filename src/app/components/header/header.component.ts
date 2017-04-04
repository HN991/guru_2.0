import { Injectable, Component, Input, NgZone } from '@angular/core';
import { Headers, Http } from '@angular/http';

@Component({
  selector: 'header-comp',
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  showBack:Boolean = false;
  constructor(private zone:NgZone){
    window['header'] = this; 
  }

  updateSettings(key, value){
    this[key] = value;
  }
}


@Injectable()
export class HeaderComponentSettings {
  constructor(private http:Http) { }
  updateSettings(key, value){
    window['header'].zone.run(() => {
      window['header'].updateSettings(key, value);
    });
  }
}
import { Injectable, Component, Input, Output, EventEmitter, NgZone } from '@angular/core';
import { Headers, Http } from '@angular/http';

@Component({
  selector: 'header-comp',
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {

  @Input() data:any;
  @Output() callBack:EventEmitter<any> = new EventEmitter();

  showBack:Boolean = false;
  constructor(private zone:NgZone){
    window['header'] = this;
    this.data = {settings:{name:"", subname:""}};
  }

  updateSettings(key, value){
    this[key] = value;
  }

  home(){
    this.callBack.emit("home");
  }

  back(){
    this.callBack.emit("back");
  }

  bookmark(){
    this.callBack.emit("bookmark");
  }

  showAllBookmark(){
    
  }

  showMenu(){
    this.callBack.emit("menu");
  }

  menu_settings(){
    this.callBack.emit("menu_settings");
  }

  search(){
    
  }
}

/*
@Injectable()
export class HeaderComponentSettings {
  constructor(private http:Http) { }
  updateSettings(key, value){
    window['header'].zone.run(() => {
      window['header'].updateSettings(key, value);
    });
  }
}*/
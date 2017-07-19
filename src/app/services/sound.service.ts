import { Injectable } from '@angular/core';

@Injectable()
export class SoundService {
  private sound:any

  constructor() {
    this.sound = new Audio();
  }

  load(src:string, type:string="audio/mpeg", autoplay:boolean = true){
    this.sound.src = src;    
    this.sound.setAttribute("src",src);
    this.sound.load();
    if (autoplay){
      this.sound.play();
    }
  }

}

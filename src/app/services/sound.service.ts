import { Injectable } from '@angular/core';

@Injectable()
export class SoundService {
  private sounds = [];

  private clips = [
    'click1',
    'click2',
    'lesson',
    'button'
  ]

  constructor() {
    this.clips.forEach(clip => {
      this.sounds[clip] = new Audio();
      this.sounds[clip].src = 'assets/sounds/' + clip + '.mp3';
      this.sounds[clip].load();
    });
  }

  load(src: string, type: string= 'audio/mpeg', autoplay: boolean = true) {
  }

  play(clip: string) {
    if (this.sounds[clip] !== undefined) {
      // this.sounds[clip].stop();
      this.sounds[clip].play();
    }
  }

}

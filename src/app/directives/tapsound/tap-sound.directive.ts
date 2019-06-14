import { Directive, HostListener, Input} from '@angular/core';
import { SoundService } from '../../services/sound.service';

@ Directive({
  selector: '[tapSound]',
})
export class TapSoundDirective {

  @Input() tapSound?: string;
  sound;

  constructor(private soundService: SoundService) {
    this.sound = new Audio();
    if (this.tapSound == undefined) {
      this.tapSound = 'click1';
    }
    this.sound.src = 'assets/sounds/' + this.tapSound + '.mp3';
    this.sound.load();
  }

  @HostListener('click') onMouseClick() {
    console.log('tapSound: ' + this.tapSound);
    if (this.tapSound == '') {
      this.tapSound = 'click1';
    }
    this.soundService.play(this.tapSound);
  }

}

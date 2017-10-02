import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TapSoundDirective } from './tapsound/tap-sound.directive'

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [
    TapSoundDirective,
  ],
  exports: [
    TapSoundDirective
  ],
})
export class DirectivesModule { }

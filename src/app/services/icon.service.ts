import { Injectable }             from '@angular/core';
import { MatIconRegistry }         from '@angular/material';
import { DomSanitizer }           from '@angular/platform-browser';

@Injectable()
export class IconService {

  constructor(
    private iconRegistry: MatIconRegistry, private sanitizer: DomSanitizer,
  ) { }

  buildUnitIcon(icon) {
    this.iconRegistry.addSvgIcon('uniticon', this.sanitizer.bypassSecurityTrustResourceUrl('assets/icons/' + icon));
  }

  buildChapterIcon(name, icon) {
    this.iconRegistry.addSvgIcon(name, this.sanitizer.bypassSecurityTrustResourceUrl('assets/icons/' + icon));
  }

  addSvgIcon(name: string, icon_path: string) {
    this.iconRegistry.addSvgIcon(name, this.sanitizer.bypassSecurityTrustResourceUrl(icon_path));
  }
}

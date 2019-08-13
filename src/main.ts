import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

import 'zone.js/dist/zone'

// disabling logs
function disableLog(fnc) {
  if (window['console'][fnc]) {
      window['console'][fnc] = function() {};
  }
}

if (environment.production) {
  enableProdMode();
} else {
  // disabling logs
  /* disableLog('log');
  disableLog('error');
  disableLog('info');
  disableLog('debug');
  disableLog('warn');
  disableLog('trace');
  disableLog('assert'); */
}
platformBrowserDynamic().bootstrapModule(AppModule).catch(err => console.log(err));


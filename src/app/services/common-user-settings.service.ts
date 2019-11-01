import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

import * as PouchDB from 'pouchdb';
import * as PouchFind from 'pouchdb-find';
import { Common } from './common';
const Pouch: PouchDB.Static = (PouchDB as any).default;
const find: PouchDB.Plugin = (PouchFind as any).default;
Pouch.plugin(find);

@Injectable()
export class CommonUserSettingsService {

  public static getPasswordHint(username) {
    return new Promise((resolve, reject) => {
      const db = new Pouch(Common.variables.dbUrl + 'users');
      db.get('password_hints').then((doc: any) => {
        if (doc[username]) {
          resolve(doc[username])
        } else { reject('Username not found.') }
      }).catch(r => {
        reject(r);
      });
    });
  }

  public static setPasswordHint(username, newhint = '') {
    return new Promise((resolve, reject) => {
      const db = new Pouch(Common.variables.dbUrl + 'users');
      db.get('password_hints').then((doc: any) => {
        doc[username] = newhint;
        db.put(doc).then(() => {
          resolve();
        }).catch((r) => {
          reject(r);
        });
      }).catch(r => {
        reject(r);
      });
    });
  }

  constructor() { }

}

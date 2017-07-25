import { NgZone, Injectable } from '@angular/core';
import { PouchDBService } from './pouchdbservice.service';

@Injectable()
export class UserdbService extends PouchDBService {
  private userid= 1;

  constructor(private zone: NgZone) {
    super(zone);
    this.databaseName = 'smartbook_' + this.userid;
    this.init();
  }
}

import { Injectable } from '@angular/core';
import { Map } from 'immutable';
import { environment } from '../../environments/environment.si';

@Injectable()
export class MessageService {

  private static messages_si = Map(environment.strings);

  public static get(key: string) {
      return MessageService.messages_si.get(key);
  }

  public get(key: string) {
      return MessageService.get(key);
  }

}

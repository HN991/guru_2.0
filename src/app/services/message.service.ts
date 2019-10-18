import { Injectable } from '@angular/core';
import { Map } from 'immutable';
import { translations } from '../translation';

@Injectable()
export class MessageService {

  private static messages_si = Map(translations);
  private static current_lang = "si";

  public static get(key: string) {
      const m = MessageService.messages_si.get(key);
      return m ? m[MessageService.current_lang] : key;
  }

  public get(key: string) {
      return MessageService.get(key);
  }

}

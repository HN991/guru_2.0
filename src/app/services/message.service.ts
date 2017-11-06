import { Injectable } from '@angular/core';
import { Map } from 'immutable';

@Injectable()
export class MessageService {

  protected _lang = 'si';

  constructor() { }
  
  private static messages_si = Map({
    'quit': 'ඉවත්වීම',
    'leave_knowledge_test' : 'ඔබ දැනුම පරීක්ෂණය හැරයාමට කැමැති ද ? ඔබ මෙතෙක් ලබාගත් ලකුණු අහිමි වි යා හැක.',
    'no_activity': 'ක්‍රියාකාරකමක් හමු නොවිණි',
  });

  public static get(key: string) {
      return MessageService.messages_si.get(key);
  }

  public get(key: string) {
      return MessageService.get(key);
  }

}

import { Injectable } from '@angular/core';
import { Map } from 'immutable';

@Injectable()
export class MessageService {

  protected _lang = 'si';

  private messages_si = Map({
    'quit': 'ඉවත්වීම',
    'leave_knowledge_test' : 'ඔබ දැනුම පරීක්ෂණය හැරයාමට කැමැති ද ? ඔබ මෙතෙක් ලබාගත් ලකුණු අහිමි වි යා හැක.',
  });

  constructor() { }

  public get(key: string) {
      return this.messages_si.get(key);
  }

}

import { Injectable } from '@angular/core';
import { Map } from 'immutable';

@Injectable()
export class MessageService {

  protected _lang = 'si';

  constructor() { }
  
  private static messages_si = Map({
    'no_activity': 'ක්‍රියාකාරකම් නොමැත',
    'no_video': 'වීඩියෝව නොමැත',
    'no_html_activity': 'ක්‍රියාකාරකම නොමැත',
    'no_quizes': 'දැනුම පරීක්ෂණයක් නොමැත',
    'quit': 'ඉවත්වීම',
    'leave_knowledge_test' : 'ඔබ දැනුම පරීක්ෂණය හැරයාමට කැමැති ද ? ඔබ මෙතෙක් ලබාගත් ලකුණු අහිමි වි යා හැක.',
  });

  public static get(key: string) {
      return MessageService.messages_si.get(key);
  }

  public get(key: string) {
      return MessageService.get(key);
  }

}

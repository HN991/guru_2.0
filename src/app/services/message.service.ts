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
    'next_section' : 'අපි දැන් [[lesson]] පාඩම වෙත යොමු වෙමු',
    'next_section_unit' : 'අපි දැන් [[unit]] ඒකකයේ, [[lesson]] පාඩම වෙත යොමු වෙමු',
    'next_section_chapter' : 'අපි දැන් [[chapter]] පරිච්ඡේදයේ, [[unit]] ඒකකයේ, [[lesson]] පාඩම වෙත යොමු වෙමු',
    'all_lessons_view_end' : 'සුභපැතුම්! සියලුම පාඩම අවසානයි',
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

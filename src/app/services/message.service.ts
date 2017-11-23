import { Injectable } from '@angular/core';
import { Map } from 'immutable';

@Injectable()
export class MessageService {

  protected _lang = 'si';

  constructor() { }
  
  private static messages_si = Map({
    'error': 'දෝෂයකි.',
    'success': 'සාර්ථකයි.',
    'quit': 'ඉවත්වීම.',
    'internet_error': 'අන්තර්ජාල දෝෂයකි.',

    'check_internet_connection': 'ඔබගේ අන්තර්ජාල සම්බන්ධතාව පරික්ෂා කරන්න.',
    'profile_update_succesful': 'ඔබගේ ගිණුම එක සාර්ථකව යාවත්කාලීන කරන ලදි.',
    'check_username_or_password': 'ඔබගේ පරිශීලක නාමය හෝ මුර පදය වැරදි, නැවත පරික්ෂා කරන්න.',
    'registration_success': 'ඔබ සාර්ථකව ලියාපදිංචි වී ඇත. කරුණාකර පද්ධතිය වෙත පිවිසීමට ඔබේ පරිශීලක නම හා මුරපදය භාවිතා කරන්න.',
    'ask_guest_login': 'අන්තර්ජාලයට සම්බන්ධ විය නොහැක. Guest ලෙස ඔබට ලොග් වීමට අවශ්යද ?.',

    'unkown_error': 'හඳුනාගත නොහැකි දෝෂයකි.',
    'invaid_username_password': 'පරිශීලක නාමය හෝ මුරපදය නිවැරදි නොවේ.',
    'required_username_password': 'පරිශීලක නාමය හා මුරපදය ඇතුලත් කිරීම අනිවාර්යයි.',
    
    'no_activity': 'ක්‍රියාකාරකම් නොමැත.',
    'no_video': 'වීඩියෝව නොමැත.',
    'no_html_activity': 'ක්‍රියාකාරකම නොමැත.',
    'no_quizes': 'දැනුම පරීක්ෂණයක් නොමැත.',
    'next_section' : 'අපි දැන් [[lesson]] පාඩම වෙත යොමු වෙමු.',
    'next_section_unit' : 'අපි දැන් [[unit]] ඒකකයේ, [[lesson]] පාඩම වෙත යොමු වෙමු.',
    'next_section_chapter' : 'අපි දැන් [[chapter]] පරිච්ඡේදයේ, [[unit]] ඒකකයේ, [[lesson]] පාඩම වෙත යොමු වෙමු.',
    'all_lessons_view_end' : 'සුභපැතුම්! සියලුම පාඩම අවසානයි.',
    'leave_knowledge_test' : 'ඔබ දැනුම පරීක්ෂණය හැරයාමට කැමැති ද ? ඔබ මෙතෙක් ලබාගත් ලකුණු අහිමි වි යා හැක.',
    
    'fullname_required': "ශිෂ්‍යයාගේ නම අවශ්‍යයි.",
    'username_required': 'පරිශීලක නම අවශ්‍යයි.',
    'username_error': 'පරිශීලක නම සඳහා විශේෂ අක්ෂර බාවිත කල නොහැක.',
    'username_cannot_use': 'වෙනත් පරිශීලකයෙකු, ඔබ බාවිතා කල පරිශීලක නාමයෙන් දැනටමත් ලියාපදිංචි වී ඇත.',
    'grade_not_matched': "ශ්‍රේණිය 9 ත් 13 ත් අතර විය යුතුයි.",
    'grade_required': "ශ්‍රේණිය අවශ්‍යයි.",
    'old_password_error': "පැරණි මුරපද නිවැරදි නොවේ.",
    'password_missmatch': "මුරපද සමාන නොවේ.",
    'password_error': "මුරපදය අක්ෂර 4 කට අඩු හා 8 කට වැඩි නොවිය යුතුය.",
    'email_error': "විද්‍යුත් තැපෑල නිවැරදි නොවේ.",
    'school_required': "පාසල අවශ්‍යයි.",
    'birthday_required': "උපන්දිනය අවශ්‍යයි.",
  });

  public static get(key: string) {
      return MessageService.messages_si.get(key);
  }

  public get(key: string) {
      return MessageService.get(key);
  }

}

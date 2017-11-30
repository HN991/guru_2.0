// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: false,
  lang: 'si',
  envName: 'si',
  dbUrl: 'http://52.187.174.120:5984/',
  strings: {
    'error': 'දෝෂයකි',
    'success': 'සාර්ථකයි',
    'quit': 'ඉවත්වීම',
    'internet_error': 'අන්තර්ජාල දෝෂයකි',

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
    'username_error': 'පරිශීලක නම සඳහා විශේෂ අක්ෂර භාවිත කල නොහැක.',
    'username_cannot_use': 'වෙනත් පරිශීලකයෙකු, ඔබ භාවිතා කල පරිශීලක නාමයෙන් දැනටමත් ලියාපදිංචි වී ඇත.',
    'grade_not_matched': "ශ්‍රේණිය 9 ත් 13 ත් අතර විය යුතුයි.",
    'grade_required': "ශ්‍රේණිය අවශ්‍යයි.",
    'old_password_error': "පැරණි මුරපද නිවැරදි නොවේ.",
    'password_missmatch': "මුරපද සමාන නොවේ.",
    'password_error': "මුරපදය අක්ෂර 4 කට අඩු හා 8 කට වැඩි නොවිය යුතුය.",
    'email_error': "විද්‍යුත් තැපෑල නිවැරදි නොවේ.",
    'school_required': "පාසල අවශ්‍යයි.",
    'birthday_required': "උපන්දිනය අවශ්‍යයි.",

    'bookmark' : 'පොත් සළකුණ',
    'name' : 'නම',
    'add' : 'එක් කරන්න',
    'cancel' : 'අවලංගු කරන්න',

    'view_list' : 'ලැයිස්තුව පෙන්වන්න',
    'view_module' : 'මොඩියුලය පෙන්වන්න',
    'home' : 'මුල් පිටුව',
    'menu' : 'මෙනුව',
    'chevron_left' : 'ආපසු',
    'tags' : 'ටැග්ස්',
    'bookmarks' : 'පොත් සළකුණු',
    'notebook' : 'සටහන් පොත',
    'show_profile' : 'ප්‍රොෆයිලය පෙන්වන්න',
    'quiz' : 'දැනුම පරීක්ෂණය',
    'lesson_unit' : 'පාඩම් කොටස',
    'short_note' : 'කෙටි සටහන්',
    'text_book' : 'පෙළ පොත',
    'activity' : 'ක්‍රියාකාරකම',
    'pencil' : 'පැන්සල',
    'pen' : 'පෑන',
    'eracer' : 'මකනය',
    'hand' : 'අත',
    'undo' : 'අහෝසි කරන්න',
    'redo' : 'නැවත කරන්න',
    'delete' : 'මකා දමන්න',
    'add_tags' : 'ටැග්ස් එක් කරන්න',
    'add_bookmark' : 'පොත් සළකුණු එක් කරන්න',
    'add_note' : 'සටහන් එක් කරන්න',

    'lessons' : 'පාඩම් මාලාව',

    'add_a_tag' : 'ටැගයක් එකතු කරන්න',
    'create_new' : 'අලුතින් නිර්මාණය කරන්න',
    'select_color' : 'වර්ණයක් තෝරන්න',
    'my_tags' : 'මගේ ටැග්ස්',

    'external_resources' : 'අතිරේක ඉගෙනුම් ආධාර',
    'external_resource' : 'අතිරේක ඉගෙනුම් ආධාරක',
    'sub_units' : 'පාඩමේ අනු කොටස්',
    'lesson_objectives' : 'ඉගෙනුම් පල',

    'do_not_show' : 'මට නැවත පෙන්නන්න එපා',

    'select_given_unit_1' : 'ඔබට පරිශීලනය කිරීමට අවශ්‍ය පාඩම,',
    'select_given_unit_2' : 'දී ඇති පාඩම් මාලාව අතුරින් තෝරන්න.',

    'incompleted_activity' : 'ක්‍රියකාරකම අසම්පූර්ණයි. නැවත උත්සාහ කරන්න',

    'select_correct_answer' : 'පහත දැක්වෙන ප්‍රකාශයේ නිරවද්‍යතාව තෝරන්න',

    'back' : 'ආපසු',
    'go' : 'ඉදිරියට',

    'recommended_action' : 'නිර්දේශිත පියවර',

    'my_lessons' : 'මගේ පාඩම්',
    'notes' : 'සටහන්',
    'select_a_unit' : 'සටහන බැලීමට අවශ්‍ය පාඩම තෝරන්න',

    'close' : 'වසන්න',
    'edit_profile' : 'ප්‍රොෆයිලය සංස්කරණය කරන්න',
    'first_name' : 'මුල් නම',
    'school' : 'පාසැල',
    'birth_day' : 'උපන්දිනය',
    'email' : 'විද්‍යුත් තැපෑල',
    'grade' : 'ශ්‍රේණිය',
    'change_password' : 'මුරපදය වෙනස් කරන්න',
    'old_password' : 'පැරණි මුරපදය',
    're_password' : 'මුරපදය යළි ටයිප් කරන්න',
    'new_password' : 'නව මුරපදය',
    'register_profile' : 'ලියාපදිංචි වන්න',
    'user_name' : 'පරිශීලක නම *',
    'password' : 'මුරපදය',
    'save' : 'සුරකින්න',

    'marks' : 'ලකුණු',
    'logout' : 'ඉවත් වන්න',
    'overall_progress' : 'සමස්ථ ප්‍රගතිය',
    'report' : 'වාර්තාව',
    'select_a_lesson_for_report' : 'වාර්තාව බැලීමට අවශ්‍ය පාඩම තෝරන්න',

    'show_answer' : 'පිලිතුර පෙන්වන්න',
    'explanation' : 'පැහැදිලි කිරීම',
    'previous_question' : 'කලින් ප්‍රශ්ණය',
    'next_question' : 'ඊලඟ ප්‍රශ්ණය',

    'improve_your_knowledge' : 'සුහුරු පෙළ පොත මගින් ඔබට නිර්දේශනය කොට ඇති කොටස වෙත යොමු වී ඔබගේ දැනුම වර්ධනය කර ගැනීමට උනන්දු වන්න.',
    'your_marks' : 'ඔබේ ලකුණු',

    'show' : 'පෙන්වන්න',
    'hide' : 'සඟවන්න',
    'correct_answers' : 'නිවැරැදි පිළිතුරු',
    'go_back' : 'ආපසු යන්න',

    'confirm' : 'තහවුරු කරන්න',
    'quit_2' : 'ඉවත්වන්න',
    'summery' : 'සමාලෝචනය',
    'login' : 'ඇතුල් වන්න',
    'internet_required' : '* පරිශීලක නාමය හරහා ඇතුලත් වීම සදහා අන්තර්ජාලය හා සම්බන්ධ වී තිබීම අනිවාර්ය බව සලකන්න.',
    'guest' : 'ආගන්තුක පරිශීලකයා',
    'no_account' : 'ඔබට ගිණුමක් නැතිද?',

    'my_profile' : 'පැතිකඩ',
    'quiz_3' : 'පරීක්ෂණය',
    'activities' : 'ක්‍රියාකාරකම්',
    'final_exam' : 'අවසන් පරීක්ෂණය',

    'delete_confirmation' : 'මෙම ටැග් එක ඉවත් කිරීමට අවශ්‍ය බව ඔබට විශ්වාසද?',

    'you_are_correct' : 'ඔව් ඔබ නිවැරදියි, එහෙමනම් පාඩමේ ඉදිරියට යමු',
    'you_are_wrong' : 'කණගාටුයි  ඔබේ පිළිතුර වැරදියි, නැවතත් පෙර කොටසට අවධානය යොමු කරන්න',
    'try' : 'උත්සාහ',
    'no_data' : 'පරික්ෂණ දත්ත නොමැත',
    'you_failed' : 'ඔබ පරීක්ෂණයෙන් අසමත් වී ඇත',
    'loading' : 'පූරණය වෙමින් ...',
    'remove_all' : 'ඔබට මෙය සම්පූර්ණයෙන්ම මකා දැමීමට අවශ්‍යද ?',
    'congratulations' : 'සුබ පැතුම්. මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම ඉහල මට්ටමක පවතී.',
    'not_congratulations' : 'මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම සාමාන්‍ය මට්ටමක පවතී.'

  }
};

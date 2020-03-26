import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, Output, EventEmitter } from '@angular/core';
import { MessageService }  from '../../services/message.service';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChapterListService } from '../../services/coursedb.service';
import { Chapter } from '../../models/chapter.model';
import { Unit } from '../../models/unit.model';
import { Lesson } from '../../models/lesson.model';
import { IconService } from '../../services/icon.service';
import { Common } from 'src/app/services/common';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent implements OnInit {
  
  @Output() callBack: EventEmitter<any> = new EventEmitter();

  search_list = [];

  meta_json: any = {};

  keywords = ['textbook', 'shortnote'];

  inputsearch:string = '';

  inSearching:boolean;

  isMobile:boolean;

  tmpTime: any;

  grade:any;
  subject:any;

  constructor(
    // public dialogRef: MdDialogRef<SearchComponent>,
    public messageService: MessageService,
    public changeRef: ChangeDetectorRef,
    public sanitizer: DomSanitizer,
    private router: Router,
    private iconService: IconService,
  ) {
    if (Common.variables.isMobile) this.isMobile = true;

    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;

    let i = 0;
    ChapterListService.AllChapters().then((chaps: any) => {
      chaps.forEach((chap: Chapter) => {
        this.meta_json[i] = {name: chap.name, icon: `assets/icons/${this.grade}_${this.subject}/course${chap.id}.svg`, svg: true, link: `chapter/${chap.id}`, url: `${chap.id}`}; i++;
        chap.units.forEach((unit: Unit) => {
          this.meta_json[i] = {name: unit.name, is_unit: true, icon: `assets/icons/${this.grade}_${this.subject}/course${chap.id}.svg`, svg: true, link: `unit/${chap.id}/${unit.id}`, url: `${chap.id}/${unit.id}`}; i++;
          unit.lessons.forEach((lesson: Lesson) => {
            this.meta_json[i] = {name: lesson.name, is_lesson: true, icon: `assets/icons/${this.grade}_${this.subject}/course${chap.id}.svg`, svg: true, class: 'grey', link: `lesson/${chap.id}/${unit.id}/${lesson.id}`, url: `${chap.id}/${unit.id}/${lesson.id}`}; i++;
            lesson.content.forEach((content: any) => {
              this.meta_json[i] = {name: content.name, icon: `assets/icons/${this.grade}_${this.subject}/s_lesson-section.png`, class: 'padding', is_content: true, link: `lesson/${chap.id}/${unit.id}/${lesson.id}/${content.id}`, url: `${chap.id}/${unit.id}/${lesson.id}/${content.id}`}; i++;
            });
          });
        });
      });
    });
  }

  ngOnInit() {
  }
  clear() {
    this.inputsearch = '';
  }
  search() {
    const search_txt = this.inputsearch.trim().toLowerCase();
    if (search_txt == '') return false;

    this.inSearching = true;
    this.search_list = [];
    this.changeRef.markForCheck();
    
    const kw = this.keywords.indexOf(search_txt);
    if (kw > -1) {
      switch (this.keywords[kw]) {
        /* case "textbook":
          for (const key in this.meta_json) {
            if (this.meta_json.hasOwnProperty(key)) {
              const element = this.meta_json[key];
              if (element.hasOwnProperty('is_lesson')){
                this.search_list.push({ name: `${element.name} (${MessageService.get('text_book')})`,
                  link: `textbook/${element.url}`,
                  icon: 'assets/icons/s_textbook.png', class:'padding' });
              }
            }
          }
          break; */
        case 'shortnote':
          for (const key in this.meta_json) {
            if (this.meta_json.hasOwnProperty(key)) {
              const element = this.meta_json[key];
              if (element.hasOwnProperty('is_unit')) {
                this.search_list.push({ name: `${element.name} (${MessageService.get('short_note')})`, link: `shortnote/${element.url}`, icon: 'assets/icons/s_shortnotes.png', class: 'padding' });
              }
            }
          }

          break;
      }
      this.inSearching = false;
      this.changeRef.markForCheck();
      return;
    }

    for (const key in this.meta_json) {
      if (this.meta_json.hasOwnProperty(key)) {
        const element = this.meta_json[key];
        if (this.multiSearch(search_txt, element.name)) {
          if (element.hasOwnProperty('is_unit')) {
            this.search_list.push({ name: element.name, link: element.link, icon: element.icon, class: 'grey' });
            this.search_list.push({ name: `${element.name} (${MessageService.get('short_note')})`, link: `shortnote/${element.url}`, icon: 'assets/icons/s_shortnotes.png', class: 'padding' });
          } else if (element.hasOwnProperty('is_lesson')) {
            this.search_list.push({ name: element.name, link: element.link, icon: 'assets/icons/s_lesson-section.png', class: 'padding' });
            /* this.search_list.push({ name: `${element.name} (${MessageService.get('text_book')})`, class:'padding', link: `textbook/${element.url}`, icon: 'assets/icons/s_textbook.png' }); */
            this.search_list.push({ name: `${element.name} (${MessageService.get('activity')})`, class: 'padding', link: `activities/${element.url}`, icon: 'assets/icons/s_acti.png' });
          } else if (element.hasOwnProperty('is_content')) {
            this.search_list.push({ name: element.name, link: element.link, icon: 'assets/icons/s_lesson-section.png', class: 'padding' });
          } else {
            const e: any = { name: element.name, svg: false, link: element.link, icon: element.icon };
            if (element.class) { e.class = element.class; }
            if (element.svg) {
              e.svg = element.svg;
              e.icon = element.name
              this.iconService.addSvgIcon(element.name, element.icon);
            }
            this.search_list.push(e);
          }
        }
      }
    }

    this.inSearching = false;
    this.changeRef.markForCheck();


    // this.search_list = [];

    /* ChapterListService.AllChapters().then((chaps:any)=>{

      chaps.forEach((chap:Chapter) => {
        //|| this.multiSearch(search_txt,chap.objective) ||
        //this.multiSearch(search_txt,chap.summary)
        if (this.multiSearch(search_txt, chap.name))
          this.search_list.push({name: chap.name, link:`chapter/${chap.id}`});

          chap.units.forEach((unit:Unit) => {
            if (this.multiSearch(search_txt, unit.name))
                this.search_list.push({name: this.boldSearchString(`${chap.name} > ${unit.name}`, search_txt), link:`unit/${chap.id}/${unit.id}`});

                unit.lessons.forEach((lesson:Lesson) => {
                  if (this.multiSearch(search_txt, lesson.name))
                    this.search_list.push({name: this.boldSearchString(`${chap.name} > ${unit.name} > ${lesson.name}`, search_txt), link:`lesson/${chap.id}/${unit.id}/${lesson.id}`});
                      lesson.content.forEach((content:any) => {
                        if (this.multiSearch(search_txt, content.name))
                          this.search_list.push({name: this.boldSearchString(`${chap.name} > ${unit.name} > ${lesson.name} > ${content.name}`, search_txt), link:`lesson/${chap.id}/${unit.id}/${lesson.id}/${content.id}`});
                      });

                });

          });

      });

      this.changeRef.markForCheck();
    }); */
  }
  searchKeyDown(event: any) {
    // if(event.keyCode == 13)
    this.inSearching = true;
    this.changeRef.markForCheck();

    clearTimeout(this.tmpTime);
    this.tmpTime = setTimeout(() => {
      this.search();
    }, 1000);
  }

  multiSearch(search: string, search_in: string) {
    // let st = search.trim().split(" ");
    // let found = 0;
    // st.forEach(s => {
    //   if (search_in.indexOf(s) > -1) found++;
    // });

    // if (found === st.length){
    //   return true;
    // }


    let st = search.toLowerCase().trim();
    st = this.replaceSpacialChars(st);
    search_in = this.replaceSpacialChars(search_in);
    if (search_in.toLowerCase().indexOf(st) > -1) {
      return true;
    }
    return false;
  }

  replaceSpacialChars(str) {
    str = str.replace('&zwj;', '');
    str = str.replace('‍', '');
    return str;
  }

  open(link: string) {
    this.router.navigate([link]);
    // this.dialogRef.close(true);
  }

  close(){
    if (this.isMobile) {
      Common.events.emit('NAV_GO_BACK');
    }
    this.callBack.emit('hide_search');
  }

  boldSearchString(str: string, search: string): string {
    // let rpl:string = `<span class="search" style="font-weight: bold; color: #0288d1;" >${search}</span>`;
    // str = str.replace(search, rpl);
    return str;
  }

}

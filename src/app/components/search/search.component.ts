import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
//import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { MessageService }  from '../../services/message.service';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChapterListService } from '../../services/coursedb.service';
import { Chapter } from '../../models/chapter.model';
import { Unit } from '../../models/unit.model';
import { Lesson } from '../../models/lesson.model';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,  
})
export class SearchComponent implements OnInit {
  search_list = [];

  constructor(
    //public dialogRef: MdDialogRef<SearchComponent>,
    public messageService: MessageService,
    public changeRef:ChangeDetectorRef,
    public sanitizer : DomSanitizer,  
    private router : Router,    
  ) { }

  ngOnInit() {
  }

  search(){
    this.search_list = [];
    let inputsearch = <HTMLInputElement>document.getElementById('txtsearch');
    let search_txt = inputsearch.value.trim();

    if(search_txt == ''){
      return false;
    }

    // this.search_list = [];

    ChapterListService.AllChapters().then((chaps:any)=>{
      
      chaps.forEach((chap:Chapter) => {
        if (this.multiSearch(search_txt, chap.name) || 
            this.multiSearch(search_txt,chap.objective) || 
            this.multiSearch(search_txt,chap.summary) 
          ) this.search_list.push({name: chap.name, link:`chapter/${chap.id}`});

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
    });
  }

  multiSearch(search:string, search_in:string){
    // let st = search.trim().split(" ");
    // let found = 0;
    // st.forEach(s => {
    //   if (search_in.indexOf(s) > -1) found++;
    // });

    // if (found === st.length){
    //   return true;
    // }

    let st = search.toLowerCase().trim();
    if (search_in.toLowerCase().indexOf(st) > -1){
      return true;
    }
    return false;
  }

  open(link:string){
    this.router.navigate([link]);
    //this.dialogRef.close(true);
  }

  boldSearchString(str:string, search:string):string{
    //let rpl:string = `<span class="search" style="font-weight: bold; color: #0288d1;" >${search}</span>`;
    //str = str.replace(search, rpl);
    return str;
  }

}

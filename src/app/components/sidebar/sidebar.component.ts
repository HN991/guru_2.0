import { Component, AfterViewInit, OnInit, Input, Output, ViewChild, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params }               from '@angular/router';
import { ChapterListService, Chapter, Unit, TextbookDBService, ShortnoteDBService } from '../../services/coursedb.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { TdExpansionPanelComponent } from '@covalent/core';

@Component({
  selector: 'app-home-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements AfterViewInit {
  chapters:Chapter[];
  units;
  @Input() appdata: any = {view: false, settings: {}, user: {name: 'Kasun Jayawardana'}}; ;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  selectedChapter: any = false;
  selectedUnit: any = false;

  @ViewChild('courses') courses: TdExpansionPanelComponent;

  params;
  current_page;

  constructor(
    private pageService: PageService,
    private route: ActivatedRoute,
    private router: Router,
    private iconService: IconService,
    ) {
  }

  ngOnInit(){
    this.route.params.subscribe((value: Params) => {
      this.params = value;
    });

    this.pageService.route.subscribe(val => {
      const pageData: string[] = this.pageService.getCurrentPageData();
      this.current_page = val;

      this.selectedUnit = undefined;

      if (pageData[0] != 'unit') this.units = undefined;

      if (pageData[0] == 'chapter' || pageData[0] == 'unit'){
        let chapter = ChapterListService.getChapterById(Number(pageData[1]))
        this.iconService.buildUnitIcon(chapter.icon);
        this.selectedChapter = chapter;
        this.units = chapter.units;
        if (pageData[0] == 'unit') {
          this.selectedUnit = ChapterListService.getUnitById(chapter.id, Number(pageData[2]));
        }
      }
    });
  }

  ngAfterViewInit() {
    setTimeout(()=> this.chapters = ChapterListService.AllChapters ); 
  }

  unitClick(id: Number){
    this.router.navigate(['unit', this.selectedChapter.id, id]);
  }

  chapterClick(id: Number){
    this.router.navigate(['chapter', id]);
  }

  openChaptersPanel(){
    this.courses.open();
  }
}


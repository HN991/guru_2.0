import { ChangeDetectionStrategy, Component, AfterViewInit, OnInit, Input, 
          Output, ViewChild, EventEmitter, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ChapterListService } from '../../services/coursedb.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { LogginService } from '../../services/loggin.service';
import { TdExpansionPanelComponent } from '@covalent/core';
import { List } from 'immutable';
import { Chapter } from '../../models/chapter.model';
import { Unit } from '../../models/unit.model';

@Component({
  selector: 'app-home-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements AfterViewInit {
  chapters: List<Chapter> = List<Chapter>();
  units;
  @Input() appdata: any = {view: false, settings: {}, user: {name: 'Kasun Jayawardana'}}; ;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  selectedChapter: any = false;
  selectedUnit: any;

  @ViewChild('courses') courses: TdExpansionPanelComponent;

  params;

  private subscriptions = [];

  constructor(
    private pageService: PageService,
    private route: ActivatedRoute,
    private router: Router,
    private iconService: IconService,
    ) {
  }

  ngOnInit(){
    /* this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.params = value;
    })); */
    this.subscriptions.push(this.pageService.route.subscribe(val => {
      if (LogginService.isLogged()) this.updateChapterList();
    }));
  }

  ngAfterViewInit() {
    if (LogginService.isLogged()) this.updateChapterList();
  }
  
  updateChapterList() {
    console.log('updateChapterList');
    ChapterListService.AllChapters().then((chaps: List<Chapter>)=> {
      /* let tmp = List<Chapter>();
      chaps.forEach(elem => {
        let ch = new Chapter(elem);
        tmp = tmp.push(ch);
      }); */
      this.chapters = chaps;
      //console.log('Chapters', tmp);
      const pageData: string[] = this.pageService.getCurrentPageData();
      
      if (pageData[0] == 'chapter' || pageData[0] == 'home') {
        this.units = undefined;
        this.selectedUnit = undefined;
        this.selectedChapter = undefined;
      }

      if (pageData[0] == 'chapter' || pageData[0] == 'unit'){
        ChapterListService.getChapterById(Number(pageData[1])).then(chapter=>{
          //this.iconService.buildUnitIcon(chapter.icon);
          this.selectedChapter = chapter;
          this.units = chapter.units;
          if (pageData[0] == 'unit') {
            ChapterListService.getUnitById(chapter.id, Number(pageData[2])).then(
              u=> this.selectedUnit = u
            )
          }
        });
      }
    });
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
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


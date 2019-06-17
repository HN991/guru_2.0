import { ChangeDetectionStrategy, ChangeDetectorRef, Component, AfterViewInit, OnInit, Input, Output, ViewChild, EventEmitter, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ChapterListService } from '../../services/coursedb.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { LogginService } from '../../services/loggin.service';
//import { TdExpansionPanelComponent } from '@covalent/core';
import { MatExpansionPanel } from '@angular/material/expansion';
import { List } from 'immutable';
import { Chapter } from '../../models/chapter.model';
import { Unit } from '../../models/unit.model';
import { ItemListComponent } from './item-list/item-list.component';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-home-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent implements AfterViewInit {
  chapters: List<Chapter> = List<Chapter>();
  units;
  @Input() appdata: any = {view: false, settings: {}, user: {name: 'Kasun Jayawardana'}}; ;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  selectedChapter: any = false;
  selectedUnit: any;

  @ViewChild('courses', {static: false}) courses: MatExpansionPanel;
  @ViewChild('ChapterList', {static: false}) ChapterList: ItemListComponent;
  @ViewChild('UnitList', {static: false}) UnitList: ItemListComponent;

  params;

  private subscriptions = [];

  constructor(
    private pageService: PageService,
    private route: ActivatedRoute,
    private router: Router,
    private iconService: IconService,
    private changeRef: ChangeDetectorRef,
    public messageService: MessageService
    ) {
  }

  ngOnInit() {
    this.subscriptions.push(this.pageService.route.subscribe(val => {
      this.updateChapterList();
    }));
  }

  ngAfterViewInit() {
    this.updateChapterList();
    this.subscriptions.push( ChapterListService.events.subscribe(event => {
      if (event == ChapterListService.EVENT_KNOWLEDGE_UPDATED) {
        this.updateChapterList();
      };
    }));
  }

  updateChapterList() {
    console.log('updateChapterList');
    ChapterListService.AllChapters().then((chaps: List<Chapter>) => {
      this.chapters = chaps;
      this.ChapterList.update();
      const pageData: string[] = this.pageService.getCurrentPageData();

      if (pageData[0] == 'chapter' || pageData[0] == 'home') {
        this.units = undefined;
        this.selectedUnit = undefined;
        this.selectedChapter = undefined;
      }

      if (pageData[0] == 'chapter' || pageData[0] == 'unit') {
        ChapterListService.getChapterById(Number(pageData[1])).then(chapter => {
          // this.iconService.buildUnitIcon(chapter.icon);
          this.selectedChapter = chapter;
          this.units = chapter.units;
          // this.UnitList.update();
          if (pageData[0] == 'unit') {
            ChapterListService.getUnitById(chapter.id, Number(pageData[2])).then(u => {
                this.selectedUnit = u
                this.changeRef.markForCheck();
              }
            )
          } else { this.changeRef.markForCheck(); }
        });
      }

      this.changeRef.markForCheck();
    });
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  unitClick(id: Number) {
    this.router.navigate(['unit', this.selectedChapter.id, id]);
  }

  chapterClick(id: Number) {
    this.router.navigate(['chapter', id]);
  }

  openChaptersPanel() {
    this.courses.open();
  }

  finalExam() {
    this.router.navigate(['quiz']);
  }
}

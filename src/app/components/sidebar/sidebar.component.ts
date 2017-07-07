import { Component, OnInit, Input, Output, ViewChild, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params }               from '@angular/router';
import { DB } from '../../services/db.service';
import { IconService } from '../../services/icon.service';
import { PageService } from '../../services/page.service';
import { TdExpansionPanelComponent } from '@covalent/core';

@Component({
  selector: 'app-home-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input() appdata:any = {view:false, settings:{}, user:{name:"Kasun Jayawardana"}};;
  @Input() chapters:any = false;
  @Input() showUnitButtons:any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  selectedChapter:any = false;
  @Input() selectedUnit:any;

  @ViewChild('courses') courses:TdExpansionPanelComponent;
  @ViewChild('units') units:TdExpansionPanelComponent;

  params;
  current_page;
 
  constructor(
    private db:DB,
    private pageService:PageService,
    private route: ActivatedRoute,
    private router: Router,
    private iconService: IconService, 
    ) {
  }

  ngOnInit() {
    this.route.params.subscribe((value:Params)=>{
      this.params = value;
    });

    this.pageService.route.subscribe(val=>{
      let pageData:string[] = this.pageService.getCurrentPageData();
      this.current_page = pageData[1];

      if (pageData[1] == 'chapter'){
        this.getChapter(Number(pageData[2]));
      }

      if (pageData[1] == 'unit'){
        this.selectedChapter = false;
        this.db.getChapterById(pageData[2]).then(
          (chapter:any)=>{
          this.iconService.buildUnitIcon(chapter.icon);
          this.selectedChapter = chapter;
          this.getUnit(Number(pageData[3]));
        });
      }
    });
  }

  unitClick(id:Number){
    this.getUnit(id);
    //this.callBack.emit({call:"unit", values:[this.selectedChapter.id, id]});
    this.router.navigate(['/home/unit', this.selectedChapter.id, id]);
  }

  getUnit(id:Number){
    this.db.getUnitById(this.selectedChapter.id, id).then(unit=>{
      this.selectedUnit = unit;
    });
  }

  chapterClick(id:Number){
    this.getChapter(id);  
    //this.callBack.emit({call:"chapter", values:[id]});
    this.router.navigate(['/home/chapter', id]);
  }

  getChapter(id:Number){
    this.selectedChapter = false;
    this.db.getChapterById(id).then((chapter:any)=>{
      this.iconService.buildUnitIcon(chapter.icon);
      this.selectedChapter = chapter;
      this.selectedUnit = false;
    });
  }

  openChaptersPanel(){
    this.courses.open();
  }
}


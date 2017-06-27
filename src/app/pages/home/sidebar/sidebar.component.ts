import { Component, OnInit, Input, Output, ViewChild, EventEmitter } from '@angular/core';
import { DB } from '../../../services/db.service';
import { TdExpansionPanelComponent } from '@covalent/core';

@Component({
  selector: 'app-home-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input() appdata:any = "";
  @Input() chapters:any = false;
  @Input() showUnitButtons:any = false;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  public selectedChapter:any = false;
  @Input() selectedUnit:any = false;

  @ViewChild('courses') courses:TdExpansionPanelComponent;
  @ViewChild('units') units:TdExpansionPanelComponent;
 
  constructor(private db:DB) {
  }

  ngOnInit() {}

  unitClick(id:Number){
    this.db.getUnitById(this.selectedChapter.id, id).then(unit=>{
      this.selectedUnit = unit;
    });
    this.callBack.emit({call:"unit", values:[this.selectedChapter.id, id]});
  }

  chapterClick(id:Number){
    this.selectedChapter = false;
    this.db.getChapterById(id).then(chapter=>{
      this.selectedChapter = chapter;
      this.selectedUnit = false;
    });
    this.callBack.emit({call:"chapter", values:[id]});
  }

  openChaptersPanel(){
    this.courses.open();
  }
}


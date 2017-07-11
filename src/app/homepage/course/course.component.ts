import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { DB }             from '../../services/db.service';
import { IconService }    from '../../services/icon.service';
import { PageService }    from '../../services/page.service';      

import { InfoContentComponentInterface } from '../info';

@Component({
  selector: 'app-home-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.scss']
})
export class InfoComponent implements OnInit, InfoContentComponentInterface {
  @Input() data:any={units:[]};
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  poster:any = "";

  constructor(private db:DB, 
    private iconService: IconService, 
    private route: ActivatedRoute,
    private router: Router,
    private pageService:PageService
  ) { }

  ngOnInit() {
    this.route.params.subscribe((value:Params)=>{
        this.db.getChapterById(value.id).then(data => {
          this.data = data
          this.pageService.updatePageTitle(this.data.name);
          this.iconService.buildUnitIcon(this.data.icon);
          if (this.data.poster != undefined){
            this.poster = "assets/data/"+this.data.id+"/"+this.data.poster;
          } 
        });
    });
  }

  showUnit(id:any){
    /*this.db.getUnitById(this.data.id, id).then((unit:any)=>{
      unit.chapterid = this.data.id;
      this.callBack.emit(unit);
    });*/
    this.router.navigate(['unit', this.data.id,  id ]);
  }

}

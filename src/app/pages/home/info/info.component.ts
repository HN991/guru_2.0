import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { DB } from '../../../services/db.service';

import { InfoContentComponentInterface } from '../info';

import { MdIconRegistry }         from '@angular/material';
import { DomSanitizer }           from '@angular/platform-browser';

@Component({
  selector: 'app-home-info',
  templateUrl: './info.component.html',
  styleUrls: ['./info.component.scss']
})
export class InfoComponent implements OnInit, InfoContentComponentInterface {
  @Input() data:any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  poster:any = "";

  constructor(private db:DB, private iconRegistry: MdIconRegistry, private sanitizer: DomSanitizer) { }

  ngOnInit() {
    this.iconRegistry.addSvgIcon( 'icon', this.sanitizer.bypassSecurityTrustResourceUrl("./assets/icons/"+this.data.icon))
    if (this.data.poster != undefined){
      this.poster = "assets/data/"+this.data.id+"/"+this.data.poster;
    }
  }

  showUnit(id:any){
    this.db.getUnitById(this.data.id, id).then((unit:any)=>{
      unit.chapterid = this.data.id;
      this.callBack.emit(unit);
    });
  }

}

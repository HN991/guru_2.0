import {ChangeDetectionStrategy, Component, OnInit, ViewChild} from '@angular/core';
import {MatDialogRef, MatSelect} from '@angular/material';
import {UserdbService} from '../../../../../services/userdb.service';
import { MessageService } from '../../../../../services/message.service';

@Component({
  selector: 'app-tags-add',
  templateUrl: './tags-add.component.html',
  styleUrls: ['./tags-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagsAddComponent implements OnInit {
  private userDB: UserdbService;
  // private tagsService: TagsService;
  public defaultValue = '';
  color = '#E14473';
  tags;
  colorPalette = [
    '#E14473',
    '#3EBC91',
    '#F2A837',
    '#57BC2F',
    '#5573BF',
    '#C37AC3'
  ];
  colorindex: number;
  @ViewChild('colorselect', {static: false})colorSelect: MatSelect;
  @ViewChild('tagname', {static: false})tagname: any;

  constructor(
    public dialogRef: MatDialogRef < TagsAddComponent >,
    public messageService: MessageService
  ) {}

  ngOnInit() {
    /* TagsService.getAllTags().then((val:any)=>{
     this.tags=val;
  }); */
  }

  remove(e) {}

  selectTag(sTag, sColor) {
    const a: any = this.tagname // document.getElementById('tagname')
    a.nativeElement.value = sTag;
    this.color = sColor;
    this.addtag();
  }
  addtag() {
    this.dialogRef.close({'value': this.tagname.nativeElement.value, 'color': this.color});
  }
  setcolor(color, i) {
    this.color = color;
    this.colorindex = i;
  }

  close(){
    this.dialogRef.close(false);
  }

  // save(clear = false){   this.userDB.put("", {type:"tag", link: []}); }
}

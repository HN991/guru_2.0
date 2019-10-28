import { Component, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { TagsService, Tag } from './service/tags-add-dialog.service';
import { Router } from '@angular/router';
import { AlertService } from '../../services/alert/alert.service';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-tags',
  templateUrl: './tags.component.html',
  styleUrls: ['./tags.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagsComponent  {
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  @Output() close: EventEmitter<any> = new EventEmitter();
  subscriptions = [];
  alltags = [];
  selecttag:Tag;
  selecttagindex: number;

  constructor(
    private tagsService: TagsService,
    private router: Router,
    private changeRef: ChangeDetectorRef,
    public messageService: MessageService
  ) {
    this.updateAlltags();
    this.subscriptions.push(
      this.tagsService.ADDTAGS_EVENT.subscribe(data => {
        this.updateAlltags();
      })
    );
  }

  updateAlltags(){
    this.tagsService.getAllTags().then((ret:any)=>{
      this.alltags = ret;  
      this.changeRef.markForCheck();
    });
  }

  remove(index: number) {
    this.tagsService.removeItem(this.selecttagindex, index);
    this.changeRef.markForCheck();
  }

  removetag(tag) {
    if (this.selecttag.items !== undefined && this.selecttag.items.length > 0) {
      AlertService.alert('', this.messageService.get('delete_confirmation'),
        [AlertService.BTN_YES, AlertService.BTN_NO]).then(rep => {
          if (rep == AlertService.BTN_YES) { 
            this.tagsService.removeTag(this.selecttagindex);
            this.selecttag = undefined;
            this.selecttagindex = undefined;
            this.changeRef.markForCheck();
          }
        });
    } else {
      this.tagsService.removeTag(this.selecttagindex);
      this.selecttag = undefined;
      this.selecttagindex = undefined;
      this.changeRef.markForCheck();
    }
  }

  selectTag(index) {
    this.selecttagindex = index;
    this.selecttag = this.tagsService.getTag(index);
    this.changeRef.markForCheck();
  }

  goto(index: number) {
    const gotag = this.selecttag.items[index];
    this.callBack.emit('hide_tags');
    this.router.navigate([`${gotag.url.url}/` + Date.now()]);
  }

  closeTags(){
    this.close.emit('close');
  }

}

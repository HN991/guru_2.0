import { Component, OnInit, Output, EventEmitter, AfterViewInit,
         ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { TagsService } from './service/tags-add-dialog.service';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { UserdbService } from '../../services/userdb.service';
import { AlertService } from '../../services/alert/alert.service';
import { MessageService } from '../../services/message.service';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-tags',
  templateUrl: './tags.component.html',
  styleUrls: ['./tags.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagsComponent  {
  private userDB: UserdbService;
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  @Output() close: EventEmitter<any> = new EventEmitter();
  subscriptions = [];
  alltags = [];
  selecttag: any;
  selecttagindex: number;

  constructor(
    private tagsService: TagsService,
    private router: Router,
    private pageService: PageService,
    private changeRef: ChangeDetectorRef,
    public messageService: MessageService
  ) {
    this.alltags = TagsService.alltags;
    this.subscriptions.push(
      this.tagsService.onChange.subscribe(data => {
        this.alltags = data;
        this.changeRef.markForCheck();
      })
    );

    //this.pageService.updatePageTitle(this.messageService.get('my_tags'));
  }

  ngAfterViewInit() {
  }

  remove(index: number) {
    this.tagsService.remove(this.selecttagindex, index);
    this.changeRef.markForCheck();
  }

  removetag(tag) {
    if (this.selecttag.link !== undefined && this.selecttag.link.length > 0) {
      AlertService.alert('', this.messageService.get('delete_confirmation'),
        [AlertService.BTN_YES, AlertService.BTN_NO]).then(rep => {
          if (rep == AlertService.BTN_YES) { 
            this.tagsService.removetag(this.selecttag);
            this.selecttag = undefined;
            this.selecttagindex = undefined;
            this.changeRef.markForCheck();
          }
        });
    } else {
      this.tagsService.removetag(this.selecttag);
      this.selecttag = undefined;
      this.selecttagindex = undefined;
      this.changeRef.markForCheck();
    }
  }

  selectTag(index) {
    this.selecttagindex = index;
    this.selecttag = this.alltags[index];
    this.changeRef.markForCheck();
  }

  goto(index: number) {
    const gotag = this.selecttag.link[index];
    this.callBack.emit('hide_tags');
    // if (gotag.url.type == 'lesson')
    this.router.navigate([`${gotag.url.url}/` + Date.now()]);
  }

  closeTags(){
    this.close.emit('close');
  }

}

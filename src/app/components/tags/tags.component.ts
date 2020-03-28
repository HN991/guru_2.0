import { Component, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { TagsService } from './service/tags-add-dialog.service';
import { Router } from '@angular/router';
import { AlertService } from '../../services/alert/alert.service';
import { MessageService } from '../../services/message.service';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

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
  selecttag: any;
  selecttagindex: number;

  grade:any;
  subject:any;
  
  constructor(
    //private tagsService: TagsService,
    private router: Router,
    private changeRef: ChangeDetectorRef,
    public ads: AppDefaultsService,
    public messageService: MessageService
  ) {
    this.alltags = TagsService.alltags;
    this.subscriptions.push(
      /* this.tagsService.onChange.subscribe(data => {
        this.alltags = data;
        this.changeRef.markForCheck();
      }) */
    );

    this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;
  }

  ngAfterViewInit() {
  }

  remove(index: number) {
    //this.tagsService.remove(this.selecttagindex, index);
    this.changeRef.markForCheck();
  }

  removetag(tag) {
   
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

import { Component, OnInit, ChangeDetectorRef, EventEmitter, Output } from '@angular/core';
import { Location } from '@angular/common';
import { MessageService } from '../../services/message.service';
//import { TagsService } from '../tags/service/tags-add-dialog.service';
import { PageService } from '../../services/page.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';
import { HelpComponent } from '../help/help.component';
import { IconService } from '../../services/icon.service';
import {LogginService, User} from '../../services/loggin.service';
import { Common } from 'src/app/services/common';
import { AlertService } from 'src/app/services/alert/alert.service';

@Component({
  selector: 'app-left-bar',
  templateUrl: './left-bar.component.html',
  styleUrls: ['./left-bar.component.scss']
})
export class LeftBarComponent implements OnInit {
  largeHeader: boolean;
  view: boolean;
  isMobile: boolean;
  @Output()callBack: EventEmitter< any > = new EventEmitter();
  user: User;

  constructor(
    //private tagsService: TagsService,
    private pageService: PageService,
    private _location: Location,
    private router: Router,
    private iconService: IconService,
    private logginService: LogginService,
    private dialog: MatDialog,
    public sanitizer: DomSanitizer,
    private alertService: AlertService,
    private changeRef: ChangeDetectorRef,
    public messageService: MessageService) {
      if (Common.variables.isMobile) this.isMobile = true;
      this.iconService.addSvgIcon('tb_notebookfill', 'assets/icons/tb_notebookfill.svg');


    this.logginService.getUser().then((u: User) => {
      this.user = u;
      this.changeRef.markForCheck();
    });
  }

  ngOnInit() {
  }

  category() {
    this.callBack.emit('category');
  }

  subject() {
    this.callBack.emit('subject');
  }

  home() {
    this.callBack.emit('home');
  }

  showMenu() {
    this.callBack.emit('menu');
  }

  back() {
    this._location.back();
  }

  switchView() {
    this.view = !this.view;
    this.callBack.emit('switchView');
    this.pageService.common.emit('switchView');
  }

  tags() {
    const name = '';
    //this.tagsService.add();
  }

  showBookmarks() {
    this.callBack.emit('show_bookmarks');
    this.callBack.emit('menu');
  }

  showTags() {
    this.callBack.emit('show_tags');
  }

  logout() {
    this.alertService.alert(this.messageService.get('logout'), this.messageService.get('logout_confirm'), [this.alertService.BTN_CONFIRM, this.alertService.BTN_NOTCONFIRM])
    .then(ret=>{
      if (ret == this.alertService.BTN_CONFIRM) this.logginService.loginEvent.emit({action: this.logginService.EVENT_LOGOUT, value: true});
    });
  }

  userprofile() {
    // this.callBack.emit("menu_settings");
    this.router.navigate(['profile']);
    this.callBack.emit('menu');
  }

  notebook() {
    this.router.navigate(['notebook']);
  }
  search() {}

  showHelp() {
    const cmpdata = {width: 'auto', height: 'auto'};
    if (Common.variables.isMobile) {
      cmpdata.width = '80vw';
    } else {
      cmpdata.height = '80vh';
    }
    const dialogRef = this.dialog.open(HelpComponent, {});
    const ds = dialogRef.afterClosed().subscribe(val => {
      if (val) {

      }
      ds.unsubscribe();
    });
  }

  showSearch() {
    this.callBack.emit('show_search');
  }

}

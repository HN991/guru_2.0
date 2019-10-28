import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, Output, EventEmitter, NgZone, ViewChild } from '@angular/core';
import {Router} from '@angular/router';
import {Location} from '@angular/common';
import {MatSelect, MatButtonToggle, MatDialog} from '@angular/material';

import {PageService} from '../../services/page.service';
import {IconService} from '../../services/icon.service';
import {TextbookService} from '../../services/textbook.service';
import {LogginService, User} from '../../services/loggin.service';
import { MessageService } from '../../services/message.service';

//import {BookmarkService} from '../../components/bookmarks/service/bookmark.service';
//import {TagsService} from '../../components/tags/service/tags-add-dialog.service';

import {StudenttextbookComponent} from '../../notebook/studenttextbook/studenttextbook.component';
import {OverlayNotpadService} from '../../services/overlay-notpad.service';

import {DomSanitizer} from '@angular/platform-browser';

import { HelpComponent } from '../help/help.component';

import { environment } from '../../../environments/environment';
import { AllLessonsDialogComponent } from '../../all-lessons-dialog/all-lessons-dialog.component';
import { ActivateService } from '../../homepage/activate/activate.service';
import { ChapterListService, mainDB, mainDBService } from '../../services/coursedb.service';
import { Chapter } from '../../services/structure.service';
import { Common } from '../../services/common';

@Component({
  selector: 'app-header-comp',
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
  //changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  @Input()data: any = {
    settings: {
      name: '',
      subname: ''
    }
  };
  @Output()callBack: EventEmitter < any > = new EventEmitter();
  current_page = 'home';
  pageData;
  pageTitle = '';
  breadCrumb: any[] = [];

  c_chapter: number;
  c_unit: number;
  c_lesson: number;
  
  realHeight: number;

  private subscriptions = [];

  showBack: Boolean = false;
  showDownload: Boolean = false;
  showAddNote = true;
  user: User;
  profileImage;

  view: boolean;
  largeHeader: boolean;
  isActivated: any = undefined;
  isMobile: boolean;

  price:String;
  isFree:boolean = true;
  courseid: number;
  chapter_data:any;

  constructor(
    //private bookmarkService: BookmarkService,
    //private tagsService: TagsService,
    private pageService: PageService,
    private iconService: IconService,
    private _mainDBService: mainDBService,
    private _location: Location,
    private router: Router,
    private dialog: MatDialog,
    private logginService: LogginService,
    private changeRef: ChangeDetectorRef,
    public sanitizer: DomSanitizer,
    public activateService: ActivateService,
    public messageService: MessageService) {

    if (window['isMobile']) this.isMobile = true;
    window['header'] = this;
    this.subscriptions.push(this.pageService.route.subscribe(val => {
      this.current_page = val;
      console.log(this.current_page);
      this.largeHeader = (val === 'lesson' || val === 'activities' || val === 'textbook' || val === 'shortnote');
      this.realHeight = 100; //this.largeHeader ? 100 : 50;
      if (this.current_page === 'textbook' || this.current_page === 'shortnote') {
        setTimeout(() => {
        }, 100);
      }

      if (this.current_page === 'textbook') {
        this.showDownload = true;
      }

      this.showAddNote = true;
      if (this.current_page === 'shortnote') {
        this.showAddNote = false;
      }

      const pdata = this.pageService.getCurrentPageData();

      switch (this.current_page){
        case 'unit':
        case 'lesson':
        case 'quiz':
        case 'textbook':
        case 'shortnote':
          this.c_chapter = Number(pdata[1]);

          this._mainDBService.getInstance().then(inst=>{
            this.price = window['price'];
            this.isActivated = this.isFree = Boolean(inst.free);
            this.courseid = Number(window['product']);
            this.changeRef.markForCheck();

            if (!this.isFree)
              //ChapterListService.getChapterById(this.c_chapter).then((data:any)=>{
                //this.chapter_data = data;
                this.activateService.isActivated(this.courseid)
                .then((r: boolean) => {
                  this.isActivated = r;
                  if (!this.isActivated){
                    this.subscriptions.push(Common.activationEvent.subscribe(data => {
                      if (data.action == 'ACTIVE') this.isActivated = data.value;
                    }));
                  }
                  this.changeRef.markForCheck();
                }).catch(e => {
                  this.isActivated = false;
                  this.subscriptions.push(Common.activationEvent.subscribe(data => {
                    if (data.action == 'ACTIVE') this.isActivated = data.value;
                  }));
                  this.changeRef.markForCheck();
                });
              //});
          });

          this.c_unit = Number(pdata[2]);
          if (pdata[3] !== undefined) {
            this.c_lesson = Number(pdata[3]);
          } else { this.c_lesson = undefined; }
        break;

        defalt:
        break;
      }

      this.iconService.addSvgIcon('tb_tags', 'assets/icons/tb_tags.svg');
      this.iconService.addSvgIcon('tb_bookmark', 'assets/icons/tb_bookmark.svg');
      this.iconService.addSvgIcon('tb_notebook', 'assets/icons/tb_notebook.svg');

      this.changeRef.markForCheck();

    }));

    this.subscriptions.push(this.pageService.pageTitle.subscribe(val => {
      setTimeout(() => {
        this.pageTitle = val;
        this.breadCrumb = [];
        this.changeRef.markForCheck();
      });
    }));

    this.subscriptions.push(this.pageService.pageTitleBreadCrumb.subscribe(val => {
      this.pageTitle = '';
      setTimeout(() => {
        this.breadCrumb = JSON.parse(val);
        this.changeRef.markForCheck();
      });
    }));

    this.logginService.getUser().then((u: User) => {
      this.user = u;
      this.profileImage = u.image;
      this.changeRef.markForCheck();
    });

    window.addEventListener('resize', () => {
      this.ngAfterViewInit();
    });
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  ngAfterViewInit() {
    //const _breadcrumb = <HTMLDivElement>document.getElementsByClassName('breadcrumb')[0];
    const _left_btnset = <HTMLDivElement>document.getElementsByClassName('left-btnset')[0];
    const _other_buttons = <HTMLDivElement>document.getElementsByClassName('other_buttons')[0];

    if (environment.lang == 'ti') {
      _other_buttons.classList.add('ti');
    }

    //_breadcrumb.style.width = (window.innerWidth - (_left_btnset.clientWidth + _other_buttons.clientWidth) + 'px');
  }

  updateSettings(key, value) {
    this[key] = value;
  }

  openMenu(){
    this.callBack.emit('menu');
  }

  home() {
    // this.callBack.emit("home");
    this.router.navigate(['home']);
  }

  switchView() {
    this.view = !this.view;
    this.callBack.emit('switchView');
    this.pageService.common.emit('switchView');
  }

  back() {
    /* if (this.current_page === 'quiz' && 'QUIZ_INPROGRESS' === this.pageService.getState()) {
      AlertService.alert(this.messageService.get('quit'), this.messageService.get('leave_knowledge_test'),
      [AlertService.BTN_CONFIRM, AlertService.BTN_NOTCONFIRM])
      .then(ret=>{
        if (ret == AlertService.BTN_CONFIRM) this._location.back();
      });
    } else  */

    //this._location.back();
    //this.changeRef.markForCheck();

    Common.events.emit('NAV_GO_BACK');

  }

  bookmark() {
    const name = '';
    //this.bookmarkService.add();
  }

  tags() {
    const name = '';
    //this.tagsService.add();
  }

  showChapterQuiz() {
    this.router.navigate(['quiz', this.c_chapter ]);
    //this.callBack.emit('chapter_quiz');
  }

  showBookmarks() {
    this.callBack.emit('show_bookmarks');
  }

  showTags() {
    this.callBack.emit('show_tags');
  }

  showMenu() {
    this.callBack.emit('menu');
  }

  userprofile() {
    // this.callBack.emit("menu_settings");
    this.router.navigate(['profile']);
  }

  notebook() {
    this.router.navigate(['notebook']);
  }

  search() {}

  showNotesBookmarks() {}

  textbook() {
    const pdata = this.pageService.getCurrentPageData();
    const dialogRef = this.dialog.open(StudenttextbookComponent, {width: '98%'});
    dialogRef.componentInstance.chapter = this.c_chapter;
    dialogRef.componentInstance.units = this.c_unit;
    dialogRef.componentInstance.lesson = this.c_lesson;
  }

  showHelp() {
    const cmpdata = {width: 'auto', height: 'auto'};
    if (window['isMobile']) {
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

  downloadTextBook() {
    window.open('http://www.edupub.gov.lk/BooksDownload.php', '_blank')
  }

  popLessonPanel(url:string){
    const splits = url.split("/");
    const dialogRef = this.dialog.open(AllLessonsDialogComponent, {width: '95%'});
    if (splits.length > 0) dialogRef.componentInstance.sel_chapter_id = Number(splits[0]);
    if (splits.length > 1) dialogRef.componentInstance.sel_unit_id = Number(splits[0]);
  }

  activate(){
    Common.activationEvent.emit({'action' : 'SHOW_ACTIVATION'});
  }
}

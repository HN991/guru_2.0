import { ChangeDetectionStrategy, ChangeDetectorRef,
  Injectable, Component, Input, Output, EventEmitter,
         NgZone, ViewChild, AfterViewInit } from '@angular/core';
import {Router, ActivatedRoute, Params} from '@angular/router';
import {Headers, Http} from '@angular/http';
import {Location} from '@angular/common';
import {MdSelect, MdButtonToggle, MdButton} from '@angular/material';

import {PageService} from '../../services/page.service';
import {IconService} from '../../services/icon.service';
import {TextbookService} from '../../services/textbook.service';
import {LogginService, User} from '../../services/loggin.service';
import { AlertService } from '../../services/alert/alert.service';
import { MessageService } from '../../services/message.service';

import {BookmarkService} from '../../components/bookmarks/service/bookmark.service';
import {TagsService} from '../../components/tags/service/tags-add-dialog.service';

import {MdDialog, MdDialogRef} from '@angular/material';
import {StudenttextbookComponent} from '../../notebook/studenttextbook/studenttextbook.component';
import {OverlayNotpadService} from '../../services/overlay-notpad.service';

import {DomSanitizer} from '@angular/platform-browser';

import { HelpComponent } from '../help/help.component';

import { environment } from '../../../environments/environment';
import { Common } from '../../services/common';

@Component({
  selector: 'app-header-comp',
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  @Input()data : any = {
    settings: {
      name: '',
      subname: ''
    }
  };
  @Output()callBack : EventEmitter < any > = new EventEmitter();
  current_page = 'home';
  pageData;
  pageTitle = '';
  breadCrumb : any[] = [];

  c_chapter : number;
  c_unit : number;
  c_lesson : number;


  private subscriptions = [];

  color;
  colorPalette = ['255,000,000', '190,000,255', '255,255,000', '000,090,255', '020,255,000'];
  largeHeader : boolean;
  overlayNotpadst : boolean = false;
  @Input()_height = 50;
  @Input()public realHeight = 50;
  @ViewChild('colorselect')colorSelect : MdSelect;
  @ViewChild('pencil')pencil : MdButtonToggle;
  @ViewChild('brush')brush : MdButtonToggle;
  @ViewChild('erase')erase : MdButtonToggle;
  @ViewChild('hand')hand : MdButtonToggle;

  showBack : Boolean = false;
  showDownload : Boolean = false;
  showAddNote:boolean = true;
  showShare : Boolean = false;
  user : User;
  profileImage = window['user'].image;
  sitelogo = window['logo'];

  constructor(
    private zone : NgZone,
    private bookmarkService : BookmarkService,
    private tagsService : TagsService,
    private pageService : PageService,
    private iconService : IconService,
    private textbookService : TextbookService,
    private _location : Location,
    private router : Router,
    private dialog : MdDialog,
    private overlayNotpadService : OverlayNotpadService,
    private logginService : LogginService,
    private changeRef : ChangeDetectorRef,
    public sanitizer : DomSanitizer,
    public messageService: MessageService) {

    this.color = this.colorPalette[0];

    window['header'] = this;
    this.subscriptions.push(this.pageService.route.subscribe(val => {
      this.current_page = val;
      this.showShare = false;
      this.overlayNotpadst = false;
      this.largeHeader = (val === 'lesson' || val === 'activities' || val === 'textbook' || val === 'shortnote');
      this.realHeight = this.largeHeader ? 100 : 50;
      if (this.current_page === 'textbook' || this.current_page === 'shortnote') {
        this.showShare = true;
        setTimeout(() => {
          this.hand.checked = true;
          this.optbtn_activate('scroll');
          this.updateColorBox();
        }, 100);
      }

      if (this.current_page === 'textbook'){
        this.showDownload = true;
      }

      this.showAddNote = true;
      if (this.current_page === 'shortnote'){
        this.showAddNote = false;
      }

      let pdata = this.pageService.getCurrentPageData();
      this.c_chapter = Number(pdata[1]);
      this.c_unit = Number(pdata[2]);
      if (pdata[3] !== undefined) {
        this.c_lesson = Number(pdata[3]);
      } else this.c_lesson = undefined;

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

    //----
    this.iconService.addSvgIcon('s_exam', 'assets/icons/s_test.svg');
    this.iconService.addSvgIcon('s_lesson', 'assets/icons/s_lesson-section.svg');
    this.iconService.addSvgIcon('s_shortnotes', 'assets/icons/s_shortnotes.svg');
    //this.iconService.addSvgIcon('s_textbook', 'assets/icons/s_textbook.svg');
    this.iconService.addSvgIcon('s_acti', 'assets/icons/s_acti.svg');

    this.iconService.addSvgIcon('tb_bookmark', 'assets/icons/tb_bookmark.svg');
    this.iconService.addSvgIcon('tb_tags', 'assets/icons/tb_tags.svg');
    this.iconService.addSvgIcon('tb_summary', 'assets/icons/tb_summary.svg');
    this.iconService.addSvgIcon('tb_notebook', 'assets/icons/tb_notebook.svg');
    this.iconService.addSvgIcon('tb_overlay', 'assets/icons/tb_overlay.svg');
    this.iconService.addSvgIcon('tb_notebookfill', 'assets/icons/tb_notebookfill.svg');

    this.iconService.addSvgIcon('tb_undo', 'assets/icons/undo.svg');
    this.iconService.addSvgIcon('tb_redo', 'assets/icons/redo.svg');
    this.iconService.addSvgIcon('tb_higligter', 'assets/icons/higligter.svg');
    this.iconService.addSvgIcon('tb_eraser', 'assets/icons/eraser.svg');

    this.iconService.addSvgIcon('download', 'assets/icons/download.svg');
    this.iconService.addSvgIcon('share', 'assets/icons/share.svg');

    this.logginService.getUser().then((u : User) => {
      this.user = u;
      //this.profileImage = u.image;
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
    let _breadcrumb = <HTMLDivElement>document.getElementsByClassName('breadcrumb')[0];
    let _left_btnset = <HTMLDivElement>document.getElementsByClassName('left-btnset')[0];
    let _other_buttons = <HTMLDivElement>document.getElementsByClassName('other_buttons')[0];

    if (environment.lang == 'ti'){
      _other_buttons.classList.add('ti');
    }

    _breadcrumb.style.width = (window.innerWidth - (_left_btnset.clientWidth + _other_buttons.clientWidth) + "px");
  }

  updateColorBox() {
    setTimeout(() => {
      //default select
      /* if (this.pencil.checked)
        this.optbtn_activate('pencil');
      else */
      if (this.brush.checked)
        this.optbtn_activate('brush');
      else if (this.erase.checked)
        this.optbtn_activate('eraser');
      else if (this.hand.checked)
        this.optbtn_activate('scroll');
      else
        this.brush.checked = true;

      let o : any = document
        .getElementById('optionButtons')
        .getElementsByClassName('mat-select-value-text')[0];
      this.color = this.colorPalette[0];
      if (o) {
        o.style.backgroundColor = `rgb(${this.color})`;
        this.subscriptions.push(this.colorSelect.change.subscribe((e) => {
          console.log(e);
          if (o) o.style.backgroundColor = `rgb(${e.value})`;
          this.textbookService.setColor(e.value);
          this.changeRef.markForCheck();
        }));
      }

      this.changeRef.markForCheck();
    });
  }

  optbtn_activate(type) {
    this.textbookService.trigger(type);
    this.changeRef.markForCheck();
  }

  updateSettings(key, value) {
    this[key] = value;
  }

  home() {
    //this.callBack.emit("home");
    this.router.navigate(['home']);
  }

  view : boolean;

  switchView() {
    this.view = !this.view;
    this.callBack.emit('switchView');
    this.pageService.common.emit('switchView');
  }

  goSiteHome(){
    window.open(window['homeurl'], '_parent');
  }

  back() {
    /* if (this.current_page === 'quiz' && 'QUIZ_INPROGRESS' === this.pageService.getState()) {
      AlertService.alert(this.messageService.get('quit'), this.messageService.get('leave_knowledge_test'),
      [AlertService.BTN_CONFIRM, AlertService.BTN_NOTCONFIRM])
      .then(ret=>{
        if (ret == AlertService.BTN_CONFIRM) this._location.back();
      });
    } else  */
      this._location.back();
  }

  bookmark() {
    const name = '';
    this.bookmarkService.add();
  }

  tags() {
    const name = '';
    this.tagsService.add();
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
    //this.callBack.emit("menu_settings");
    this.router.navigate(['profile']);
  }

  notebook() {
    this.router.navigate(['notebook']);
  }

  search() {}

  showNotesBookmarks() {}

  gotoExam() {
    let pdata = this.pageService.getCurrentPageData();
    this.router.navigate(['quiz', this.c_chapter, this.c_unit, this.c_lesson]);
  }

  gotoLesson() {
    let pdata = this.pageService.getCurrentPageData();
    this.router.navigate(['lesson', this.c_chapter, this.c_unit, this.c_lesson]);
  }

  gotoShortnotes() {
    let pdata = this.pageService.getCurrentPageData();
    let navData = ['shortnote', this.c_chapter, this.c_unit];
    if (this.c_lesson !== undefined) {
      navData.push(this.c_lesson);
    }
    this.router.navigate(navData);
  }

  gotoTextBook() {
    let pdata = this.pageService.getCurrentPageData();
    this.router.navigate(['textbook', this.c_chapter, this.c_unit, this.c_lesson]);
  }

  gotoActivitiy() {
    let pdata = this.pageService.getCurrentPageData();
    this.router.navigate(['activities', this.c_chapter, this.c_unit, this.c_lesson]);
  }

  textbook() {
    let pdata = this.pageService.getCurrentPageData();
    //console.log(pdata);
    const dialogRef = this.dialog.open(StudenttextbookComponent, {width: '98%'});
    dialogRef.componentInstance.chapter = this.c_chapter;
    dialogRef.componentInstance.units = this.c_unit;
    dialogRef.componentInstance.lesson = this.c_lesson;

    /* dialogRef.afterClosed().subscribe(val => {
    }); */
  }
  overlayNotepad() {
    if (this.overlayNotpadst == false) {
      this.overlayNotpadst = true;
      this.updateColorBox();
      this.overlayNotpadService.trigger(this.overlayNotpadst);
    } else {
      this.overlayNotpadst = false;
      this.overlayNotpadService.trigger(this.overlayNotpadst);
    }
  }

  /* showSearch(){
    const dialogRef = this.dialog.open(SearchComponent, {width:'100%', height:'100%'});
    //dialogRef.componentInstance.defaultValue = this.tmpName;

    let ds = dialogRef.afterClosed().subscribe(val => {
      if (val) {

      }
      ds.unsubscribe();
    });
  } */

  showHelp(){
    let cmpdata = {width:'auto', height:'auto'};
    if (window['mobilecheck']()){
      cmpdata.width = "80vw";
    } else {
      cmpdata.height = "80vh";
    }
    const dialogRef = this.dialog.open(HelpComponent, {});
    let ds = dialogRef.afterClosed().subscribe(val => {
      if (val) {

      }
      ds.unsubscribe();
    });
  }

  showSearch(){
    this.callBack.emit('show_search');
  }

  share(){
    //this.callBack.emit('share');
    this.pageService.common.emit({type:'share'})
  }

  downloadTextBook(){
    window.open("http://www.edupub.gov.lk/BooksDownload.php", "_blank")
  }
  
}

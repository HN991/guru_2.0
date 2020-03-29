import { Component, Input, Output, EventEmitter,
  ChangeDetectionStrategy, ChangeDetectorRef,
  ViewChild, AfterViewInit, AfterContentChecked, SimpleChanges,
  OnDestroy, OnInit } from '@angular/core';

import { Router, ActivatedRoute, Params } from '@angular/router';
import { ChapterListService} from '../services/coursedb.service';
import { MatButtonToggleGroup, MatSelect, MatButtonToggle } from '@angular/material';
import { UserdbService } from '../services/userdb.service';
import { IconService } from '../services/icon.service';
import { PageService } from '../services/page.service';
import { TextbookService } from '../services/textbook.service';
import { AlertService } from '../services/alert/alert.service';

//import { BookmarkService } from '../components/bookmarks/service/bookmark.service';
//import { TagsService } from '../components/tags/service/tags-add-dialog.service';
import { MessageService} from '../services/message.service';
import { environment } from '../../environments/environment';
import { OverlayNotpadService } from '../services/overlay-notpad.service';
import { Common } from '../services/common';
import { AppDefaultsService } from '../services/app-defaults.service';

declare const device;
declare const cordova;

@Component({
  selector: 'app-textbook',
  templateUrl: './textbook.component.html',
  styleUrls: ['./textbook.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextbookComponent implements AfterContentChecked, AfterViewInit, OnDestroy {

  static TEXTBOOK = 'textbook';
  static SHORTNOTE = 'shortnote';
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter;
  @Input() loaded = false;
  @ViewChild('matgroup', {static: false}) matgroup: MatButtonToggleGroup;

  type = 'textbook';
  tmpUrl = '';
  imgURL = '';

  pages = [];
  store = '';
  img = new Image();
  loaderror = false;
  colorPalette: any = [];
  color = '255,200,0';
  GCO = 'multiply';
  opacity = 0.1;

  slide_view_div: HTMLDivElement;
  canvas_wrapper: HTMLDivElement;
  oldWidth;
  oldHeight;

  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  canvasImage: HTMLCanvasElement;
  ctxImage: CanvasRenderingContext2D;
  undos = [];
  lines = [];
  isDrawing = false;
  matButtonToggleGroup;
  scrollable = false;
  points = [];
  currentLineWidth = 30;
  canvas_rect = {x: 0, y: 0, width: 0, height: 0};

  currentBook = 1;
  currentPage = 0;

  canGoPrevious = false;
  canGoNext = false;

  currentTool = '';

  zoom_level = 1;
  scaleX = 1;
  scaleY = 1;
  imageX:number = 0;
  imageY:number = 0;
  imageWidth:number = 0;
  imageHeight:number = 0;
  canvasWidth = 0;
  canvasHeight = 0;

  org_clientWidth;
  org_clientHeight;

  subscriptions = [];

  iconClass = '';

  breadCrumb: any[];
  c_chapter = 0;
  c_unit = 0;
  c_lesson = 0;
  pagename: string;

  storageLocation = '';
  web_xpath = '';

  compLoaded = false;

  prev;
  prev_scaled;
  curXPos = 0;
  curYPos = 0;
  curDown = false;

  largeHeader: boolean;
  overlayNotpadst = false;
  @Input()_height = 50;
  @Input()public realHeight = 50;
  @ViewChild('colorselect', {static: false})colorSelect: MatSelect;
  @ViewChild('pencil', {static: false})pencil: MatButtonToggle;
  @ViewChild('brush', {static: false})brush: MatButtonToggle;
  @ViewChild('erase', {static: false})erase: MatButtonToggle;
  @ViewChild('hand', {static: false})hand: MatButtonToggle;
  showShare: Boolean = false;

  constructor(
    private changeRef: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService,
    private alertService: AlertService,
    private textbookService: TextbookService,
    private iconService: IconService,
    private userDB: UserdbService,
    //private bookmarkService: BookmarkService,
    //private tagsService: TagsService,
    private overlayNotpadService: OverlayNotpadService,
    public messageService: MessageService
    ) {
      iconService.addSvgIcon('brush', 'assets/icons/higligter.svg');

      this.subscriptions.push (this.pageService.route.subscribe(xpage => {
        this.type = this.pageService.getCurrentPage();

        const pageData = this.pageService.getCurrentPageData();
        this.c_chapter = Number(pageData[1]);
        this.c_unit = Number(pageData[2]);
        this.tmpUrl = `${this.type}/${this.c_chapter}/${this.c_unit}/`;

        if (pageData[3] !== undefined && Number(pageData[3]) > 0 && Number(pageData[3]) < 1000 ) {
          this.c_lesson = Number(pageData[3]);
          this.tmpUrl += `${this.c_lesson}/`;
        } else {
          this.c_lesson = 0;
        }

        this.currentPage = null;
        if (pageData[4] != undefined && Number(pageData[4]) > 0 && Number(pageData[4]) < 1000 ) {
          this.currentPage = Number(pageData[4]);
          this.tmpUrl += `${this.currentPage}`;
        }

        //setTimeout(() => { this.startComponent(); }, 400);
      }));

      if (Common.variables.isMobile && window['cordova'] == true) {
        console.log(device.platform);
        switch (device.platform) {
            case 'Android':
                this.storageLocation = 'file:///storage/emulated/0/';
                break;
            case 'iOS':
                this.storageLocation = cordova.file.documentsDirectory;
                break;
        }
      }

      this.showShare = true;

      this.iconService.addSvgIcon('s_exam', 'assets/icons/s_test.svg');
      this.iconService.addSvgIcon('s_lesson', 'assets/icons/s_lesson-section.svg');
      this.iconService.addSvgIcon('s_shortnotes', 'assets/icons/s_shortnotes.svg');
      // this.iconService.addSvgIcon('s_textbook', 'assets/icons/s_textbook.svg');
      this.iconService.addSvgIcon('s_acti', 'assets/icons/s_acti.svg');

      this.iconService.addSvgIcon('tb_summary', 'assets/icons/tb_summary.svg');
      this.iconService.addSvgIcon('tb_overlay', 'assets/icons/tb_overlay.svg');
      this.iconService.addSvgIcon('tb_notebookfill', 'assets/icons/tb_notebookfill.svg');

      this.iconService.addSvgIcon('tb_undo', 'assets/icons/undo.svg');
      this.iconService.addSvgIcon('tb_redo', 'assets/icons/redo.svg');
      this.iconService.addSvgIcon('tb_higligter', 'assets/icons/higligter.svg');
      this.iconService.addSvgIcon('tb_eraser', 'assets/icons/eraser.svg');

      this.iconService.addSvgIcon('download', 'assets/icons/download.svg');
      this.iconService.addSvgIcon('share', 'assets/icons/share.svg');

      this.optbtn_activate('scroll');

      this.changeRef.markForCheck();
  }

  createBreadCrumb(name) {
    const bc = [];
    ChapterListService.getChapterById(this.c_chapter).then(c => {
      //bc.push ( {name: c.name, url: `${c.id}`} );

      ChapterListService.getUnitById(this.c_chapter, this.c_unit).then(u => {
        bc.push ({name: u.name, url: `${c.id}/${u.id}`});
        /* if (this.c_lesson > 0) {
          ChapterListService.getLessonById(this.c_chapter, this.c_unit, this.c_lesson).then(l => {
            this.tmpUrl = `${this.type}/${this.c_chapter}/${this.c_unit}/${this.c_lesson}` + ((this.currentPage) ? `/${this.currentPage}` : '');
            this.pagename = `${u.name} - ${l.name} (${this.type})` + ((this.currentPage !== null) ? ` - page ${this.currentPage + 1}` : '');
            this.bookmarkService.setData({ url: this.tmpUrl }, `${this.pagename}`);
            this.tagsService.setData({ url: this.tmpUrl }, `${this.pagename}`, this.c_chapter);

            bc.push ({name: l.name, url: `${c.id}/${u.id}/${l.id}`});
            if (l !== undefined) {
              bc.push ({name: name, url: `${c.id}/${u.id}/${l.id}`});
            } else {
              bc.push ({name: name, url: `${this.type}/${c.id}/${u.id}`});
            }

            this.pageService.updatePageBreadCrumb(bc);
            this.changeRef.markForCheck();
          });
        } else {
          this.tmpUrl = `${this.type}/${this.c_chapter}/${this.c_unit}/`;
          this.pagename = `${u.name} (${this.type})`;
          this.bookmarkService.setData({ url: this.tmpUrl }, `${this.pagename}`);
          this.tagsService.setData({ url: this.tmpUrl }, `${this.pagename}`, this.c_chapter);
        } */
        this.pageService.updatePageBreadCrumb(bc);
      });
    });
  }

  ngAfterViewInit() {
    //this.hand.checked = true;
    setTimeout(() => {
      this.startComponent(); 
      this.updateColorBox();
    }, 500);
  }
  ngOnInit() {
  }
  startComponent() {
    this.slide_view_div = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];
    this.canvas_wrapper = <HTMLDivElement>document.getElementById('canvas-wrapper');
    this.canvas         = <HTMLCanvasElement>document.getElementById('canvas');
    this.ctx            = <CanvasRenderingContext2D>this.canvas.getContext('2d');

    this.canvasImage    = <HTMLCanvasElement>document.getElementById('canvasImage');
    this.ctxImage       = <CanvasRenderingContext2D>this.canvasImage.getContext('2d');

    this.org_clientWidth = this.slide_view_div.clientWidth
    this.org_clientHeight = this.slide_view_div.clientHeight

    // creating color palette
    this.colorPalette = [
      '255,000,000',
      '190,000,255',
      '255,200,000',
      '000,090,255',
      '020,255,000'
    ];
    this.color = this.colorPalette[0];

    /* this.subscriptions.push (this.textbookService.onColorChange.subscribe(c => {
      this.color = c;
      this.changeRef.markForCheck();
    })); */
    this.subscriptions.push (this.textbookService.event.subscribe(type => {
      this.iconClass = type;
      switch (type) {
        case 'pencil':
          this.activate_pencil(null);
        break;
        case 'brush':
          this.activate_brush(null);
        break;
        case 'eraser':
          this.activate_erasor(null);
        break;
        case 'scroll':
          this.activate_hand(null);
        break;
        case 'undo':
          this.undo();
        break;
        case 'redo':
          this.redo();
        break;
        case 'clear':
          this.clear();
        break;
      }
      this.changeRef.markForCheck();
    }));

    if (this.type == TextbookComponent.TEXTBOOK) {
      this.activate_hand(null);
        ChapterListService.getLessonById(Number(this.c_chapter), Number(this.c_unit), Number(this.c_lesson))
        .then(lesson => {
          // if (typeof lesson.textbook == "string"){
            this.loadPage(lesson.textbook, this.currentPage);
          // }
      })
    } else {
      if (this.type == 'shortnote') { this.activate_hand(null); }
      setTimeout(() => this.initBookPage());
    }

    this.subscriptions.push(this.pageService.common.subscribe((ev: any) => {
      if (ev.type == 'share') {
        if (!Common.variables.isMobile) {
          window.open(this.imgURL, '_blank');
        } else {
          this.downloadFileToMobile(this.imgURL);
        }
      }
    }));

    this.compLoaded = true;
  }

  downloadFileToMobile(fileUri) {
    window['resolveLocalFileSystemURL'](
    fileUri,
    (fileEntry) => {
      const parentEntry:any = this.storageLocation + 'Download';
      fileEntry.copyTo(parentEntry, 'newFile.pdf', () => {
        console.log('File downloaded');
      },
      () => {
        console.log('File downloaded error');
      });
    },
    (e: any) => {
      console.log('File downloaded error');
    });
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  buildPageCache() {
    if (this.pages !== undefined) {
      this.pages = [];
      this.pages[1] = [];
      this.pages[2] = [];
      for (let i = 1; i <= environment.textbook1; i++) {
        const x = this.pad(i, 2, 0);
        this.pages[1].push({id: i, url: `textbook/1/${x}.jpg` });
      }
      for (let j = 1; j <= environment.textbook2; j++) {
        const x = this.pad(j, 3, 0);
        this.pages[2].push({id: j, url: `textbook/2/${x}.jpg` });
      }
    }
  }

  pad(number, length, padchar) {
    let ret = '';
    const l = number.toString().length;
    for (let i = 0; i < length - l; i++) {
      ret += padchar.toString();
    }
    ret += number.toString();
    return ret;
  }

  ngAfterContentChecked() {
    if (this.loaded && this.pages.length > 0 &&
      (this.slide_view_div.clientWidth != this.oldWidth ||
        this.slide_view_div.clientHeight != this.oldHeight)) {
      this.calcScale();
      this.initBookPage();
    }
  }

  loadPage(bookPage, basePage = null) {

    if (typeof bookPage == 'string') {
      const path = bookPage.split('_');
      this.currentBook  = Number(path[0]);
      this.currentPage = Number(path[1]) - 1;
    }

    if (basePage) {
      this.currentPage = basePage - 1;
    }
    this.buildPageCache();
    this.initBookPage();
  }

  initBookPage() {
    this.loaded = false;
    
    if (this.type !== TextbookComponent.TEXTBOOK) {
      this.canGoPrevious = false;
      this.canGoNext = false;
    } else {
      this.canGoPrevious = (this.currentPage > 0);
      this.canGoNext = (this.currentPage < this.pages[this.currentBook].length - 1);

      if (this.pages[this.currentBook][this.currentPage] == undefined) {
        this.nextPage();
      }
    }
    let url = this.pages.length > 0 ? this.pages[this.currentBook][this.currentPage].url : '';
    if (this.type !== TextbookComponent.TEXTBOOK) {
      url = `shortnotes/${this.c_chapter}_${this.c_unit}.jpg`;
      this.store = `${this.type}_${this.c_chapter}_${this.c_unit}`;
    } else {
      this.store = `${this.type}_${this.currentBook}_${this.currentPage}`;
    }

    const _t          = this;
    const canvasSize  = {width: 1000, height: 450};

    this.oldWidth  = this.org_clientWidth;
    this.oldHeight = this.org_clientHeight;

    this.loaderror  = false;
    this.img        = new Image();
    this.img.onload = () => {
      // _t.canvas.width  = _t.img.width;
      // _t.canvas.height = _t.img.height;

      const cw = this.oldWidth * this.zoom_level;
      //const ch = this.oldHeight * this.zoom_level;

      this.imageWidth = this.img.width;
      this.imageHeight = this.img.height;

      const wrh = this.img.width / this.img.height;
      const newWidth = cw;
      const newHeight = (newWidth / wrh);
      /*if (newHeight > ch) {
          newHeight = ch;
          newWidth = newHeight*wrh;
      }*/


      this.canvas.width = newWidth;
      this.canvas.height = newHeight;

      this.imageX = Math.max(0, (this.org_clientWidth - newWidth)/ 2);
      this.imageY = Math.max(0, (this.org_clientHeight - newHeight)/ 2);

      this.canvas.style.left = this.imageX + 'px';
      //this.canvasImage.style.left = this.imageX + 'px';

      this.canvas.style.top = this.imageY + 'px';
      //this.canvasImage.style.top = this.imageY + 'px';

      this.canvasWidth = newWidth;
      this.canvasHeight = newHeight;

      this.canvasImage.width = newWidth + this.imageX;
      this.canvasImage.height = newHeight + this.imageY;

      this.canvas_rect = {x: this.imageX, y: this.imageY, width: newWidth, height: newHeight};

      let lines;
      this.lines = [];
      this.userDB.get(this.store).then((result: any) => {
        if (result.value) { lines = JSON.parse(result.value); }
        if (result.width && result.height) {
        // this.scaleX = Math.min(this.canvas.width,result.width)/Math.max(this.canvas.width,result.width);
        // this.scaleY = Math.min(this.canvas.height,result.height)/Math.max(this.canvas.height,result.height);
        if (lines != '') { this.lines = lines; }
        }
        this.redrawLines();
      }, error => {
        console.log(error);
      });
      this.calcScale();
      this.redrawLines();

      this.loaded = true;

      this.changeRef.markForCheck();
    };
    this.img.onerror = () => {
      const loaderror: any = document.querySelector('.loaderror')
      loaderror.style.display = 'block';
      this.loaderror = true;
      this.loaded = true;
      this.changeRef.markForCheck();
    }

    this.web_xpath = Common.variables.data_root + Common.variables.selected_grade + '_' + environment.lang + '_' + Common.variables.selected_subject + "/";

    this.img.src = this.imgURL =  (Common.variables.data_root !== undefined ? this.web_xpath : 'assets/') + url;

    if (this.type == TextbookComponent.TEXTBOOK) {
      this.createBreadCrumb(this.messageService.get('text_book'));
    } else {
      this.createBreadCrumb(this.messageService.get('short_note'));
      this.breadCrumb = [];
    }
    this.changeRef.markForCheck();
  }

  calcScale() {
    this.scaleX = Math.min(this.canvasWidth, this.imageWidth) / Math.max(this.canvas.width, this.imageWidth);
    this.scaleY = Math.min(this.canvasHeight, this.imageHeight) / Math.max(this.canvas.height, this.imageHeight);
    // this.scaleX = Math.min(this.canvasWidth)/Math.max(this.canvas.width);
    // this.scaleY = Math.min(this.canvasHeight)/Math.max(this.canvas.height);
    console.log(this.scaleX, this.scaleY);
  }

  nextPage() {
    if (this.currentPage < this.pages[this.currentBook].length - 1) {
      this.currentPage++;
      this.initBookPage();
    }
  }

  PreviousPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.initBookPage();
    }
  }




  /* Toolbar */

  updateColorBox() {
    setTimeout(() => {
      // default select
      /* if (this.pencil.checked)
        this.optbtn_activate('pencil');
      else */
      /* if (this.brush.checked) {
        this.optbtn_activate('brush');
      } else if (this.erase.checked) {
        this.optbtn_activate('eraser');
      } else if (this.hand.checked) {
        this.optbtn_activate('scroll');
      } else {
        this.brush.checked = true;
      } */
      this.color = this.colorPalette[0];

      const o: any = document.querySelector('.side-tools .mat-select-value');
      if (o) o.style.backgroundColor = `rgb(${this.color})`; 
      /* if (o) {
        o.style.backgroundColor = `rgb(${this.color})`;
        this.subscriptions.push(this.colorSelect.selectionChange.subscribe((e) => {
          console.log(e);
          if (o) { o.style.backgroundColor = `rgb(${e.value})`; }
          this.textbookService.setColor(e.value);
          this.changeRef.markForCheck();
        }));
      } */

      this.changeRef.markForCheck();
    });
  }

  colorChange($e){
    const s:any = this.colorSelect.selected;
    this.color = this.colorPalette[Number(s.value)];
    const o: any = document.querySelector('.side-tools .mat-select-value');
    if (o) {
      o.style.backgroundColor = `rgb(${this.color})`; 
      this.changeRef.markForCheck();
    }
  }

  optbtn_activate(type) {
    this.textbookService.trigger(type);
    this.changeRef.markForCheck();
  }

  optbtn_zoom(zoom){
    if (zoom == 'in'){
      if (this.zoom_level == 0.5) this.zoom_level += 0.5;
      else if (this.zoom_level <= 5) this.zoom_level += 1;
    } else if (zoom == 'out'){
      if (this.zoom_level >= 2) this.zoom_level -= 1;
      else if (this.zoom_level > 0.5) this.zoom_level -= 0.5;
    }
    this.initBookPage();
  }

  overlayNotepad() {
    if (this.overlayNotpadst == false) {
      this.overlayNotpadst = true;
      this.overlayNotpadService.trigger(this.overlayNotpadst);
    } else {
      this.overlayNotpadst = false;
      this.overlayNotpadService.trigger(this.overlayNotpadst);
    }
  }

  share() {
    // this.callBack.emit('share');
    this.pageService.common.emit({type: 'share'})
  }


  /* Toolbar end -------------------- */












  activate_pencil(e) {
    this.currentTool = 'pencil';
    this.currentLineWidth = 2;
    this.opacity = 1;
    this.scrollable = false;
    this.GCO = 'multiply';
  }

  activate_erasor(e) {
    this.currentTool = 'erasor';
    this.currentLineWidth = 30 * (this.zoom_level/2);;
    this.opacity = 1;
    this.scrollable = false;
    this.GCO = 'destination-out';
  }

  activate_brush(e) {
    this.currentTool = '';
    this.currentLineWidth = 30 * (this.zoom_level/2);
    this.opacity = 0.1;
    this.scrollable = false;
    this.GCO = 'multiply';
  }

  activate_hand(e) {
    this.currentTool = 'hand';
    this.scrollable = true;
  }

  toggleScroll(e) {
    this.scrollable = !this.scrollable;
  }

  increaseBrush() {
    if (this.currentLineWidth < 70) { this.currentLineWidth += 5; }
  }

  decreaseBrush() {
    if (this.currentLineWidth > 20) { this.currentLineWidth -= 5; }
  }
  canvasMousedown(e) {
    const mousePos = this.getMousePos(this.canvas, e);
    if (this.scrollable) {
      this.curDown = true;
      this.curYPos = mousePos.y;
      this.curXPos = mousePos.x;
      console.log(mousePos.y);
      return;
    }
    this.isDrawing = true;
    this.undos = [];
    this.points.push({ x: mousePos.x, y: mousePos.y});
    this.lines[this.lines.length] = {
        points: this.points,
        lineWidth: this.currentLineWidth,
        color: this.color,
        gco: this.GCO,
        opacity: this.opacity};

        this.ctx.beginPath();
        this.ctx.lineWidth = Math.max(2 , this.currentLineWidth * this.scaleX);
        this.ctx.strokeStyle = this.ctx.fillStyle = 'rgba(' + this.color + ',' + this.opacity + ')';
        this.ctx.lineJoin = this.ctx.lineCap = 'round';
        this.ctx.globalCompositeOperation = this.GCO;

        this.ctx.miterLimit = 10;

        this.prev_scaled = {
          x: Math.round(mousePos.x * this.scaleX),
          y: Math.round(mousePos.y * this.scaleY)
        }
        this.ctx.moveTo(this.prev_scaled.x, this.prev_scaled.y);

        this.prev = { x: mousePos.x, y: mousePos.y};
  }
  canvasMousemove(e) {
    const mousePos = this.getMousePos(this.canvas, e);
    if (this.scrollable) {
      if (this.curDown === true) {
        // this.canvas_wrapper.scrollTop = document.body.scrollLeft + (this.curXPos - e.pageX);
        this.canvas_wrapper.scrollTop = this.canvas_wrapper.scrollTop + (this.curYPos - mousePos.y);
        this.canvas_wrapper.scrollLeft = this.canvas_wrapper.scrollLeft + (this.curXPos - mousePos.x);
      }
      return;
    }
    if (!this.isDrawing) { return; }

    this.lines[this.lines.length - 1].points = this.points;

    // this.redrawLines();

    const rawDist = this.lineDistance(mousePos.x, mousePos.y, this.prev.x, this.prev.y);
    const smoothingFactor = Math.min(0.87, 0.85 + (rawDist - 60) / 3000);
    const x = mousePos.x - (mousePos.x - this.prev.x) * smoothingFactor;
    const y = mousePos.y - (mousePos.y - this.prev.y) * smoothingFactor;

    const scaled = {
      x: Math.round(x * this.scaleX),
      y: Math.round(y * this.scaleY)
    }

    this.ctx.quadraticCurveTo(this.prev_scaled.x, this.prev_scaled.y, scaled.x, scaled.y);

    this.points.push({ x: x, y: y});

    //this.prev.x = x;
    //this.prev.y = y;
    this.prev = { x: x, y: y};
    this.prev_scaled = scaled;

    this.ctx.stroke();
  }

  canvasMouseup(e) {
    if (this.scrollable) {
      this.curDown = false;
      return;
    }
    this.isDrawing = false;
    this.points = [];
    this.ctx.moveTo(this.prev_scaled.x, this.prev_scaled.y);
    this.ctx.closePath();
    this.save();
  }
  
  getMousePos(canvas, evt) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (evt.clientX - rect.left) / this.scaleX,
      y: (evt.clientY - rect.top) / this.scaleY
    };
  }

  canvasTouchstart(e) {
    if (this.scrollable || e.touches.length >= 2) {
      return;
    }
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousedown', {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    this.canvas.dispatchEvent(mouseEvent);
  }

  canvasTouchmove(e) {
    if (this.scrollable || e.touches.length >= 2) {
      return;
    }
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousemove', {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    this.canvas.dispatchEvent(mouseEvent);
  }

  canvasTouchend(e) {
    if (this.scrollable || e.touches.length >= 2) {
      return;
    }
    e.preventDefault();
    const mouseEvent = new MouseEvent('mouseup', {});
    this.canvas.dispatchEvent(mouseEvent);
  }

  getTouchPos(canvasDom, touchEvent) {
    const rect = canvasDom.getBoundingClientRect();
    return {
      x: touchEvent.touches[0].clientX - rect.left,
      y: touchEvent.touches[0].clientY - rect.top
    };
  }

  redrawLines() {
    this.clear_canvas();
    this.lines.forEach(async (line) => {
      this.drawLine(line.points,
        line.lineWidth,
        line.color,
        line.opacity || 0.1,
        line.gco || 'multiply'
      );
    })
    /*
    for (let i = 0; i < this.lines.length; i++) {
      if (!this.lines[i]){
        this.clear_canvas();
      }else{
        this.drawLine(this.lines[i].points,
                      this.lines[i].lineWidth,
                      this.lines[i].color,
                      this.lines[i].opacity || 0.01,
                      this.lines[i].gco || 'multiply'
                      );
      }
    }
    */
  }

  drawLine(points, lineWidth= 30, color = '255,200,0', opacity = 0.1, globalCompositeOperation) {
    this.ctx.beginPath();
    this.ctx.lineWidth = Math.max(2 , lineWidth * this.scaleX);
    this.ctx.strokeStyle = this.ctx.fillStyle = 'rgba(' + color + ',' + opacity + ')';
    this.ctx.lineJoin = this.ctx.lineCap = 'round';
    this.ctx.globalCompositeOperation = globalCompositeOperation;

    this.ctx.miterLimit = 10;

    this.ctx.moveTo(points[0].x * this.scaleX, points[0].y * this.scaleY);

    for (let i = 1; i < points.length; i++) {
      this.ctx.quadraticCurveTo(
        Math.round(points[i - 1].x * this.scaleX), Math.round(points[i - 1].y * this.scaleY),
          Math.round(points[i].x * this.scaleX), Math.round(points[i].y * this.scaleY)
      );
      this.ctx.stroke();
    }

    this.ctx.closePath();
    this.changeRef.markForCheck();
  }

  lineDistance(x1, y1, x2, y2) {
    // calculate euclidean distance between (x1, y1) and (x2, y2)
    const xs = Math.pow((x2 - x1) * this.scaleX, 2);
    const ys = Math.pow((y2 - y1) * this.scaleY, 2);
    return Math.sqrt(xs + ys);
  }

  clear() {
    this.alertService.alert('', this.messageService.get('remove_all'), [this.alertService.BTN_YES, this.alertService.BTN_NO])
    .then(ret => {
      if (ret == this.alertService.BTN_YES) {
        this.clear_canvas();
        this.lines[this.lines.length] = false;
        this.save(true);
      }
    });
    this.changeRef.markForCheck();
  }
  clear_canvas() {
    this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
    this.points = [];
    this.ctxImage.drawImage(this.img,
      this.canvas_rect.x, this.canvas_rect.y, this.canvas_rect.width, this.canvas_rect.height);
    this.changeRef.markForCheck();
  }

  colorBoxClick(event) {
    const _t = event.target || event.srcElement || event.currentTarget;

    const cbxs: Array<any> = Array.from(document.getElementsByClassName('color-box'));
    cbxs.forEach((e) => {
      e.classList.remove('active');
    });

    _t.classList.add('active');
    let c = _t.style.backgroundColor;
    c = c.replace('rgb(', '');
    c = c.replace(')', '');

    this.textbookService.setColor(c);

    // _t.classList.contains("erase") ? this.GCO = "xor" : this.GCO = "multiply";
  }

  redo() {
    if (this.undos.length > 0) { this.lines[this.lines.length] = this.undos.pop(); }
    this.redrawLines();
    this.save();
  }

  undo() {
    if (this.lines.length > 0) { this.undos[this.undos.length] = this.lines.pop(); }
    this.redrawLines();
    this.save();
  }

  save(clear = false) {
    this.userDB.put(this.store, {height: this.canvas.height, width: this.canvas.width, value: JSON.stringify(clear ? [] : this.lines)});
  }



  gotoExam() {
    this.router.navigate(['quiz', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.c_chapter, this.c_unit, this.c_lesson]);
  }

  gotoLesson() {
    this.router.navigate(['lesson', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.c_chapter, this.c_unit, this.c_lesson]);
  }

  gotoShortnotes() {
    const navData = ['shortnote', this.c_chapter, this.c_unit];
    /* if (this.c_lesson !== undefined) {
      navData.push(this.c_lesson);
    } */
    this.router.navigate(navData);
  }

  gotoTextBook() {
    this.router.navigate(['textbook', this.c_chapter, this.c_unit, this.c_lesson]);
  }

  gotoActivitiy() {
    this.router.navigate(['activities', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.c_chapter, this.c_unit]);
  }

}

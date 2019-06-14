import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef,
  ViewChild, AfterViewInit, AfterContentChecked, SimpleChanges,
  OnDestroy, OnInit } from '@angular/core';
import { Headers, Http }                from '@angular/http';
import {Observable} from 'rxjs';
import {OverlayNotpadService} from '../../services/overlay-notpad.service';
import { TextbookService } from '../../services/textbook.service';
import { IconService }  from '../../services/icon.service';
import { UserdbService }                  from '../../services/userdb.service';
import { PageService }                    from '../../services/page.service';
@Component({
  selector: 'app-overlay-notepad',
  templateUrl: './overlay-notepad.component.html',
  styleUrls: ['./overlay-notepad.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverlayNotepadComponent implements OnInit {

  chapter: string;
  units: string;
  lesson: string;
  slide: string;
  text = '';
  subscriptions = [];
  @Input() data: any;
  @Output() callBack: EventEmitter < Object > = new EventEmitter;
  @Input() loaded = false;
  // @ViewChild('mdgroup', {static: false}) mdgroup: MdButtonToggleGroup;

  type = 'textbook';

  pages = [];
  store = '';
  img = new Image();
  colorPalette: any = [];
  color = '255,200,0';
  GCO = 'multiply';
  opacity = 1;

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
  mdButtonToggleGroup;
  scrollable = false;
  points = [];
  currentLineWidth = 30;
  canvas_rect = {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  };
  currentPage = 0;

  canGoPrevious = false;
  canGoNext = false;

  currentTool;

  scaleX = 1;
  scaleY = 1;
  imageWidth = 0;
  imageHeight = 0;
  canvasWidth = 0;
  canvasHeight = 0;
  iconClass = '';

  breadCrumb: any[];
  c_chapter = 0;
  c_unit = 0;
  c_lesson = 0;

  prev;
  curXPos = 0;
  curYPos = 0;
  curDown = false;

  constructor(
    private changeRef: ChangeDetectorRef,
    private textbookService: TextbookService,
    private iconService: IconService,
    private overlayNotpadService: OverlayNotpadService,
    private userDB: UserdbService,
    private pageService: PageService
  ) {
    iconService.addSvgIcon('brush', 'assets/icons/higligter.svg');

    this.subscriptions.push(this.textbookService.onColorChange.subscribe(c => {
      this.color = c;
      this.changeRef.markForCheck();
    }));

    this.subscriptions.push(this.textbookService.event.subscribe(type => {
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
          this.toggleScroll(null);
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
        default :
          this.activate_brush(null);
          break;
      }
      this.changeRef.markForCheck();
    }));

    const pageData = this.pageService.getCurrentPageData();
    this.c_chapter = Number(pageData[1]);
    this.c_unit = Number(pageData[2]);
    if (pageData[3] !== undefined && Number(pageData[3]) > 0 && Number(pageData[3]) < 1000 ) {
      this.c_lesson = Number(pageData[3]);
    } else {
      this.c_lesson = 0;
    }
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  loadPage() {
    this.initBookPage();
  }

  ngOnInit() {
    this.subscriptions.push(
      this.overlayNotpadService.event.subscribe((val) => {
        if (val) {
          document.getElementById('overlay-view').className = 'add-overlay';
          // document.getElementById('view').classList.remove('hide-overlay');
          this.loadPage();
        } else {
          // document.getElementById('view').classList.remove('add-overlay');
          // document.getElementById('view').classList.add('hide-overlay');
          document.getElementById('overlay-view').className = 'hide-overlay';
        }
      })
    );
    this.slide_view_div = < HTMLDivElement > document.getElementsByClassName('view-wrapper')[0];
    this.canvas_wrapper = < HTMLDivElement > document.getElementById('canvas-wrapper');
    this.canvas = < HTMLCanvasElement > document.getElementById('canvas');
    this.ctx = < CanvasRenderingContext2D > this.canvas.getContext('2d');

    this.canvasImage = < HTMLCanvasElement > document.getElementById('canvasImage');
    this.ctxImage = < CanvasRenderingContext2D > this.canvasImage.getContext('2d');

    // creating color palette
    this.colorPalette = [
      '255,000,000',
      '190,000,255',
      '255,200,000',
      '000,090,255',
      '020,255,000'
    ];
    this.color = this.colorPalette[0];
   // this.loadPage();
  }

  ngAfterViewInit() {

  }



  initBookPage() {

    this.store = `overlay_${this.c_chapter}_${this.c_unit}_${this.c_lesson}`;
    const canvasSize = {
      width: 1000,
      height: 450
    };
    this.oldWidth = this.slide_view_div.clientWidth;
    this.oldHeight = this.slide_view_div.clientHeight;
    this.img = new Image();
    this.canvas.width = this.oldWidth;
    this.canvas.height = this.oldHeight;
    this.loaded = true;
      let lines;
      this.lines = [];
    this.userDB.get(this.store).then((result: any) => {
        if (result.value) { lines = JSON.parse(result.value); }
        if (result.width && result.height) {
          // this.scaleX = Math.min(this.canvas.width,result.width)/Math.max(this.canvas.width,result.width);
          // this.scaleY = Math.min(this.canvas.height,result.height)/Math.max(this.canvas.height,result.height);
        if (lines != '') { this.lines = lines;
        } }
        this.redrawLines();
      }, error => {
        console.log(error);
      });

    this.redrawLines();
  }

  // calcScale(){
  //   this.scaleX = Math.min(this.canvasWidth, this.imageWidth) / Math.max(this.canvas.width, this.imageWidth);
  //   this.scaleY = Math.min(this.canvasHeight, this.imageHeight) / Math.max(this.canvas.height, this.imageHeight);
  //   console.log(this.scaleX, this.scaleY);
  // }

  activate_pencil(e) {
    this.currentTool = 'pencil';
    this.currentLineWidth = 2;
    this.opacity = 1;
    this.scrollable = false;
    this.GCO = 'multiply';
  }

  activate_erasor(e) {
    this.currentTool = 'erasor';
    this.currentLineWidth = 30;
    this.opacity = 1;
    this.scrollable = false;
    this.GCO = 'destination-out';
  }

  activate_brush(e) {
    this.currentTool = '';
    this.currentLineWidth = 30;
    this.opacity = 1;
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
    this.points.push({
      x: mousePos.x,
      y: mousePos.y
    });
    this.lines[this.lines.length] = {
      points: this.points,
      lineWidth: this.currentLineWidth,
      color: this.color,
      gco: this.GCO,
      opacity: this.opacity
    };

    this.ctx.beginPath();
    this.ctx.lineWidth = Math.max(2, this.currentLineWidth * this.scaleX);
    this.ctx.strokeStyle = this.ctx.fillStyle = 'rgba(' + this.color + ',' + this.opacity + ')';
    this.ctx.lineJoin = this.ctx.lineCap = 'round';
    this.ctx.globalCompositeOperation = this.GCO;

    this.ctx.miterLimit = 10;

    this.ctx.moveTo(mousePos.x * this.scaleX, mousePos.y * this.scaleY);

    this.prev = {
      x: mousePos.x,
      y: mousePos.y
    };
  }
  canvasMousemove(e) {
    const mousePos = this.getMousePos(this.canvas, e);
    if (this.scrollable) {
      if (this.curDown === true) {
        // this.canvas_wrapper.scrollTop = document.body.scrollLeft + (this.curXPos - e.pageX);
        this.canvas_wrapper.scrollTop = this.canvas_wrapper.scrollTop + (this.curYPos - mousePos.y);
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

    this.ctx.quadraticCurveTo(
      this.prev.x * this.scaleX, this.prev.y * this.scaleY,
      x * this.scaleX, y * this.scaleY
    );

    this.points.push({
      x: x,
      y: y
    });

    this.prev.x = x;
    this.prev.y = y;

    this.ctx.stroke();

  }
  canvasMouseup(e) {
    if (this.scrollable) {
      this.curDown = false;
      return;
    }
    this.isDrawing = false;
    this.points = [];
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
    this.lines.forEach(async(line) => {
      this.drawLine(line.points,
        line.lineWidth,
        line.color,
        line.opacity || 0.01,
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

  drawLine(points, lineWidth = 30, color = '255,200,0', opacity = 1, globalCompositeOperation) {
    this.ctx.beginPath();
    this.ctx.lineWidth = Math.max(2, lineWidth * this.scaleX);
    this.ctx.strokeStyle = this.ctx.fillStyle = 'rgba(' + color + ',' + opacity + ')';
    this.ctx.lineJoin = this.ctx.lineCap = 'round';
    this.ctx.globalCompositeOperation = globalCompositeOperation;

    this.ctx.miterLimit = 10;

    this.ctx.moveTo(points[0].x * this.scaleX, points[0].y * this.scaleY);

    for (let i = 1; i < points.length; i++) {
      this.ctx.quadraticCurveTo(
        points[i - 1].x * this.scaleX, points[i - 1].y * this.scaleY,
        points[i].x * this.scaleX, points[i].y * this.scaleY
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
    this.clear_canvas();
    this.lines[this.lines.length] = false;
    this.save(true);
  }
  clear_canvas() {
    this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    this.ctxImage.drawImage(this.img,
      this.canvas_rect.x, this.canvas_rect.y, this.canvas_rect.width, this.canvas_rect.height);
    this.changeRef.markForCheck();
  }

  colorBoxClick(event) {
    const _t = event.target || event.srcElement || event.currentTarget;

    const cbxs: Array < any > = Array.from(document.getElementsByClassName('color-box'));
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
}


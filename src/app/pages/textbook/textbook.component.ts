import { Component, Input, Output, EventEmitter, 
  ViewChild, AfterViewInit, OnDestroy, OnInit } from '@angular/core';
import { DB }             from '../../services/db.service';
import { MdButtonToggleGroup } from '@angular/material';
import { PouchDBService }       from '../../services/pouchdbservice.service';

@Component({
  selector: 'app-textbook',
  templateUrl: './textbook.component.html',
  styleUrls: ['./textbook.component.scss']
})
export class TextbookComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() data: any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter;
  @Input() loaded:boolean = false;
  @ViewChild('mdgroup') mdgroup:MdButtonToggleGroup;

  pages = [];
  store = "";
  img = new Image();  
  colorPalette:any = [];
  color = '255,200,0';
  GCO = "multiply";
  canvas:HTMLCanvasElement;
  ctx:CanvasRenderingContext2D;
  undos = [];
  lines = [];
  isDrawing = false;
  mdButtonToggleGroup;
  scrollable = false;
  points = [];
  currentLineWidth = 20;
  canvas_rect = {x:0, y:0, width:0, height:0};
  currentPage = 0;

  canGoPrevious = false; 
  canGoNext = false;

  constructor(private db:DB, private userDB:PouchDBService) { }

  ngOnInit() {
    //creating color palette
    this.colorPalette = [
      "255,000,000",
      "190,000,255",
      "255,200,000",
      "000,090,255",
      "020,255,000"
    ];
    this.color = this.colorPalette[0];
  }

  ngAfterViewInit() {
    this.db.getTextbook(this.data.chapterid).then((pages:any) => {
      this.pages = pages;
    
      this.data.path = "assets/data/"+this.data.chapterid+"_"+this.data.unitid+"_"+this.data.lessonid+"/";
      this.db.getTextBookById(this.data.chapterid,this.data.unitid,this.data.lessonid).then(bookPage => {
        this.data.bookPage = bookPage;  

        let i = 0;
        this.pages.forEach((element) => {
          i++;
          if (element.id == this.data.bookPage) this.currentPage = i;
        });
        this.initBookPage();
      });

    });
  }

  initBookPage(){
    this.canGoPrevious = (this.currentPage>0);    
    this.canGoNext = (this.currentPage<this.pages.length-1);

    let url = this.pages[this.currentPage].url;

    this.store = "textbook_"+this.data.chapterid+"_"+this.data.unitid+"_"+this.data.lessonid+"_"+this.currentPage;
    
    var _t          = this;
    var canvasSize  = {width:1000, height: 450};    
    var slide_view_div: HTMLDivElement = <HTMLDivElement>document.getElementsByClassName('slide-view')[0];

    this.canvas     = <HTMLCanvasElement>document.getElementById('canvas');
    this.ctx        = <CanvasRenderingContext2D>this.canvas.getContext("2d");

    this.img        = new Image();
    this.img.onload = () => {
      //_t.canvas.width  = _t.img.width;
      //_t.canvas.height = _t.img.height;

      let cw = slide_view_div.clientWidth;
      let ch = slide_view_div.clientHeight;

      let wrh = this.img.width / this.img.height;
      let newWidth = cw;
      let newHeight = newWidth / wrh;
      /*if (newHeight > ch) {
          newHeight = ch;
          newWidth = newHeight*wrh;
      }*/
      let _x = (cw-newWidth)/2;
      //let _y = (ch-newHeight)/2;


      this.canvas.width = newWidth;
      this.canvas.height = newHeight;

      this.canvas_rect = {x:_x, y:0, width:newWidth, height:newHeight};

      if (typeof(Storage) !== "undefined") {
          //var ls = localStorage.getItem(this.store);
          this.lines = [];
          this.userDB.get(this.store).then((result) => {
            if (result.value) this.lines = JSON.parse(result.value);
            this.redrawLines();
          }, error => {
            console.log(error);
          });
          this.redrawLines();
      }
      
      this.loaded = true;
    }
    this.img.src    = "assets/"+url;
  }

  nextPage(){
    if(this.currentPage<this.pages.length-1){
      this.currentPage++;
      this.initBookPage();
    }
  }
  PreviousPage(){
    if(this.currentPage>0){
      this.currentPage--;
      this.initBookPage();
    }
  }












  toggleScroll(e){
    this.scrollable = (this.mdgroup.selected.id == "hand");
  }

  increaseBrush(){
    if (this.currentLineWidth < 70) this.currentLineWidth += 5;
  }

  decreaseBrush(){
    if (this.currentLineWidth > 20) this.currentLineWidth -= 5;    
  }


  canvasMousedown(e) {
    if (this.scrollable) return;
    this.isDrawing = true;
    this.undos = [];
    var mousePos = this.getMousePos(this.canvas, e);
    this.points.push({ x: mousePos.x, y: mousePos.y });
    this.lines[this.lines.length] = {points:this.points, lineWidth:this.currentLineWidth, color:this.color, gco:this.GCO}
  }
  canvasMousemove(e) {
    if (this.scrollable) return;
    if (!this.isDrawing) return;
    var mousePos = this.getMousePos(this.canvas, e);
    this.points.push({ x: mousePos.x, y: mousePos.y });
    this.lines[this.lines.length-1].points = this.points;
    this.redrawLines();
  }
  canvasMouseup() {
    if (this.scrollable) return;
    this.isDrawing = false;
    this.points = [];
    this.save();
  }
  getMousePos(canvas, evt) {
    let rect = canvas.getBoundingClientRect();
    return {
      x: evt.clientX - rect.left,
      y: evt.clientY - rect.top
    };
  }

  canvasTouchstart(e){
    if (this.scrollable) return;
    e.preventDefault();
    let touch = e.touches[0];
    let mouseEvent = new MouseEvent("mousedown", {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    this.canvas.dispatchEvent(mouseEvent);
  }

  canvasTouchmove(e){
    if (this.scrollable) return;
    e.preventDefault();
    let touch = e.touches[0];
    let mouseEvent = new MouseEvent("mousemove", {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    this.canvas.dispatchEvent(mouseEvent);
  }

  canvasTouchend(e){
    if (this.scrollable) return;
    e.preventDefault();
    let mouseEvent = new MouseEvent("mouseup", {});
    this.canvas.dispatchEvent(mouseEvent);
  }

  getTouchPos(canvasDom, touchEvent) {
    let rect = canvasDom.getBoundingClientRect();
    return {
      x: touchEvent.touches[0].clientX - rect.left,
      y: touchEvent.touches[0].clientY - rect.top
    };
  }



  redrawLines(){
      this.clear_canvas();
      for (var i = 0; i < this.lines.length; i++) {
        if (!this.lines[i])
          this.clear_canvas();
        else
          this.drawLine(this.lines[i].points,
                        this.lines[i].lineWidth,
                        this.lines[i].color, 
                        this.lines[i].gco || "multiply");
      }
  }

  drawLine(points, lineWidth=20, color = '255,200,0', globalCompositeOperation){
    this.ctx.beginPath();
    this.ctx.lineWidth = lineWidth;
    this.ctx.strokeStyle = this.ctx.fillStyle = "rgba("+color+",0.7)";
    this.ctx.lineJoin = this.ctx.lineCap = "round";
    this.ctx.globalCompositeOperation = globalCompositeOperation;
    
    this.ctx.moveTo(points[0].x, points[0].y);
    for (var i = 1; i < points.length; i++) {
        this.ctx.lineTo(points[i].x, points[i].y);
    }
    this.ctx.stroke();
  }

  clear(){
    this.clear_canvas();
    this.lines[this.lines.length] = false;
    this.save(true);
  }
  clear_canvas(){
    this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    this.ctx.drawImage(this.img, 
      this.canvas_rect.x, this.canvas_rect.y, this.canvas_rect.width, this.canvas_rect.height);
  }

  colorBoxClick(event){
    let _this = event.target || event.srcElement || event.currentTarget;
    
    let cbxs:Array<any> = Array.from(document.getElementsByClassName("color-box"));
    cbxs.forEach((e)=>{
      e.classList.remove("active");
    })

    _this.classList.add("active");
    let c = _this.style.backgroundColor;
    c = c.replace("rgb(","");
    this.color = c.replace(")","");
   
    _this.classList.contains("erase") ? this.GCO = "xor" : this.GCO = "multiply";
  }

  redo(){
    if(this.undos.length > 0) this.lines[this.lines.length] = this.undos.pop()
    this.redrawLines();
    this.save();
  }

  undo(){
    if(this.lines.length > 0) this.undos[this.undos.length] = this.lines.pop();
    this.redrawLines();
    this.save();
  }

  save(clear = false){
    if (typeof(Storage) !== "undefined") {
      //localStorage.setItem(this.store, JSON.stringify(clear ? '' : this.lines));
      this.userDB.put(this.store, {"value":JSON.stringify(clear ? '' : this.lines)});
    }
  }

  ngOnDestroy() {
  }
}

import { Component, OnInit, Input, Output,
  EventEmitter, ChangeDetectionStrategy,
  AfterViewInit, OnDestroy ,ViewChild,ChangeDetectorRef } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';
import { DragulaService } from 'ng2-dragula/ng2-dragula';
import { Subscription} from 'rxjs';
import { PageService } from './../../../services/page.service';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'app-drag-and-drop',
  templateUrl: './drag-and-drop.component.html',
  styleUrls: ['./drag-and-drop.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DragAndDropComponent implements ContentComponentInterface, OnInit {
  @Input() data: any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  @ViewChild("contentDiv", {static: false}) contentDiv:HTMLDivElement;
  userFeedback : any[] = [];

  feedback :string="";

  private userFeedbackCount:number=0;
  private finalfeedback :number =0;
  private emptyfeedback:number=0;
  private perantdarg:any;
  private dragAndDropQtype:string ="one-to-one"
  private emptyFeedback:boolean=false;
  customcss :CSS;
  review: boolean = false;
  padding:any={
    left :50,
    top :0
  };
  scale:number =0.39
  elementBoxSize:any = {
    width : 75,
    height : 163,
    padding : 0
  }
  buttonGroup :any ={
    width : 2048,
    height : 292,
    back :{ width : 132,
            height : 132,
            top:120,
            left:615
    },
    next :{ width : 132,
            height : 132,
            top:120,
            left:1301
    },
    confirm :{ width : 177,
            height : 177,
            top:76 ,
            left:814
    },
    correctAnswer:{ width : 177,
            height : 177,
            top:76,
            left:1058
    },
     skip:{ width : 132,
            height : 132,
            top:114,
            left:1857
    },
    alert:{
      left: 700
    }
  }
contentDivWidth:number =0;
backImagesrc:string="";
correctImagesrc:string="";
buttonScale :number=0;
confirm:boolean=false;
  subscriptions: Array<Subscription> = []
  border:any =1;
  elements:any;
  dropBoxes:any;
  fullscreen:Subscription;

  constructor(private dragulaService: DragulaService, private pageService: PageService,private changeDetectorRef: ChangeDetectorRef,public messageService: MessageService) {
 this.correctImagesrc = "assets/question/buttonGroup/theme1/correctAnswerDisable.png";
  }

  ngOnInit() {
     if(this.data.back){
      this.backImagesrc = "assets/question/buttonGroup/theme1/backDisable.png";
    }
    else{
      this.backImagesrc = "assets/question/buttonGroup/theme1/back.png";
    }
     if(this.data.review){
      this.review = this.data.review;
      console.log(this.review);
    }
    if(!this.data.background){
      this.data.background ="background1";
    }
    if(this.data.emptyfeedback){
      this.emptyFeedback =this.data.emptyfeedback;
    }
    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(()=> {
          this.slideScale();
      },400);
    }));
    this.dragAndDropQtype=this.data.type;
    setTimeout(()=>{this.callBack.emit({loaded:true});});
    console.log("ngOnInit");
    this.createQuestion(this.data);

    this.subscriptions.push(this.dragulaService.drag.subscribe((value) => {
      console.log(`drag: ${value[0]}`);
      this.onDrag(value.slice(1));
    }));

    this.subscriptions.push(this.dragulaService.drop.subscribe((value) => {
      console.log(`drop: ${value[0]}`);
      this.onDrop(value.slice(1));
    }));

  }
  ngAfterViewInit(){
     setTimeout(() => {
      this.slideScale();
      this.userFeedbackCount=0;
      this.feedback ="";
      this.finalfeedback  =0;
      console.log("ngAfterViewInit => " + this.userFeedbackCount);

      for(var i=0;i<this.data.dropBoxCount;i++){
          this.userFeedback[i]="";
          console.log(this.userFeedback);
      }
    });
  }

  private onDrop(args) {
    let [e, el] = args;
    if(el.id !=='elementArea'){
      if(this.dragAndDropQtype=="one-to-one"){

        if(el.children.length==1){

        }else{
          this.userFeedbackCount--;
          this.perantdarg.appendChild(el.lastChild);
        }
        let[leftallign,topallign]=this.contentCenter(e,el);
        e.style.left=leftallign+"px";
        e.style.top=topallign+"px";
      }else if(this.dragAndDropQtype=="one-to-many"){
        let clone =null;
        if(el.children.length==1){

        }else{
         this.userFeedbackCount--;
         el.removeChild(el.lastChild);
         el.removeChild(el.firstChild);
        }
        if(this.perantdarg.id=='elementArea'){
          clone = e.cloneNode(true);
          clone.id=e.id;
          clone.classList.remove('gu-transit');
          el.appendChild(clone);
          this.perantdarg.appendChild(e);
        }else{
          clone = e;
        }
        let[leftallign,topallign]=this.contentCenter(clone,el);
        clone.style.left=leftallign+"px";
        clone.style.top=topallign+"px";
      }else if(this.dragAndDropQtype=="many-to-many"){
         let clone =null;
         if(this.perantdarg.id=='elementArea'){
          clone = e.cloneNode(true);
          clone.id=e.id;
          clone.classList.remove('gu-transit');
          el.appendChild(clone);
          this.perantdarg.appendChild(e);
        }else{
          clone = e;
        }
        let[leftallign,topallign]=this.contentCenter(clone,el);
        clone.style.left=leftallign+"px";
        clone.style.top=topallign+"px";

      }else if(this.dragAndDropQtype=="many-to-one"){

        let[leftallign,topallign]=this.contentCenter(e,el);
        e.style.left=leftallign+"px";
        e.style.top=topallign+"px";

      }

    }else{
        if(this.dragAndDropQtype=="many-to-many" ||this.dragAndDropQtype=="one-to-many"){
          for(var x=0 ;x<el.children.length;x++){
            if(e.id==el.children[x].id){
                el.removeChild(el.children[x]);
            }
          }
          el.appendChild(e);
        }
    }
  }

  private onDrag(args) {
    let [e, el] = args;
    this.perantdarg=el;
    this.userFeedback[el.id]="";
     if(el.id !=='elementArea'){
     this.userFeedbackCount--;
    }
  }

  checkRespone(){
    let a =document.getElementsByClassName("question-answers-box");
    for(var k=0;k<a.length;k++){
      let getuserFeedback = a[k].children;
      let getuserFeedbackArray: any[] = [];
      let correctAnswers : any[] = [];
      correctAnswers = this.data.dropBoxes[a[k].id].elementsid;
      if(correctAnswers[0]==-1){
        if(getuserFeedback.length>0){
            this.userFeedback[a[k].id] = false;
        }else{
            this.userFeedback[a[k].id] = true;
        }
      }else{
        if(getuserFeedback.length>0 || this.emptyFeedback){
          for(var x=0;x<getuserFeedback.length;x++){
            getuserFeedbackArray.push(Number(getuserFeedback[x].id));
          }
          if(this.dragAndDropQtype=="one-to-one"){
              let arrayDiff  = correctAnswers.filter(item => getuserFeedbackArray.indexOf(item) < 0);
              if(arrayDiff.length>=correctAnswers.length){
                this.userFeedback[a[k].id] = false;
              }else{
                this.userFeedback[a[k].id] = true;
              }
          }else{
             let arrayDiff  = correctAnswers.filter(item => getuserFeedbackArray.indexOf(item) < 0);
            let arrayDiff1  = getuserFeedbackArray.filter(item => correctAnswers.indexOf(item) < 0);
            if(arrayDiff.length>0 || arrayDiff1.length>0 ){
              this.userFeedback[a[k].id] = false;
            }else{
              this.userFeedback[a[k].id] = true;
            }
          }
        }
      }
    }
    this.finalfeedback =0;
    this.emptyfeedback =0;
    this.userFeedback.forEach(element => {
      if(element===false){
          this.finalfeedback++;
      }
      if(element===""){
        this.emptyfeedback++;
      }
    });
    if(this.emptyfeedback==0){
      for(var k=0;k<a.length;k++){
        if(this.userFeedback[a[k].id]){
          if(this.review){
            a[k].classList.remove("answers-wrong");
              a[k].classList.add("answers-correct");
          }
        }else{
          if(this.review){
              a[k].classList.remove("answers-correct");
              a[k].classList.add("answers-wrong");
            }
        }
      }
      if(this.finalfeedback==0){
        this.feedback ="";
        if(!this.review){
              this.end();
        }
      }else{
        this.feedback ="";
        if(!this.review){
          this.end_goback()
        }
      }
      this.confirm=true;
      this.correctImagesrc = "assets/question/buttonGroup/theme1/correctAnswer.png";
    }else{
      this.userFeedbackCount=this.userFeedbackCount-this.emptyfeedback;
      let c =document.getElementById("confirm-alert");
      c.classList.add ("button-groups-alert-view");
      c.classList.remove ("button-groups-alert");
      setTimeout(()=>{
        c.classList.remove ("button-groups-alert-view");
        c.classList.add ("button-groups-alert");
      },1000);
    }
  }

  done_btn(){
      this.checkRespone()
  }
  confirm_btn(){
  }
  reset_btn(){
    var a =document.getElementsByClassName("question-answers-box");
    var b =document.getElementById("elementArea");
    for(var k=0;k<a.length;k++){
        if(a[k].children.length>0){
          var t1=a[k].children.length;
          for(var x=0; x<t1;x++){
            if(this.dragAndDropQtype=="one-to-one"){
              b.appendChild(a[k].children[0]);
            }else if(this.dragAndDropQtype=="one-to-many"){
              a[k].removeChild(a[k].children[x]);
            }else if(this.dragAndDropQtype=="many-to-many"){
              a[k].removeChild(a[k].children[x]);
            }else if(this.dragAndDropQtype=="many-to-one"){
                b.appendChild(a[k].children[0]);
            } 
          }
        }
    }
    for(var i=1;i<=this.data.dropBoxCount;i++){
        this.userFeedback[i]="";
        console.log(this.userFeedback);
    }
  }
  correct_answer(){
    if(this.confirm){
      this.reset_btn();

      let a =document.getElementsByClassName("question-answers-box");
      let b =document.getElementsByClassName("element");
     

      if(this.dragAndDropQtype=="one-to-one"){
          let t=b.length;
          for(var k=0;k<a.length;k++){
            let correctAnswers = this.data.dropBoxes[a[k].id].elementsid;
            let findanswer=false;
            for (var i=0;i<correctAnswers.length;i++){
              for(var l=0;l<t;l++){
                if(b[l].id==correctAnswers[i]){
                  a[k].appendChild(b[l]);
                  a[k].classList.remove("answers-wrong");
                  a[k].classList.remove("answers-correct");
                  findanswer =true;
                  t=t-1;
                  break;
                }
              }
              if(findanswer){
                  break;
              }
            }  
          }

      }else if(this.dragAndDropQtype=="one-to-many"){
         var c =document.getElementById("elementArea");
         var d =c.children;
             for(var k=0;k<a.length;k++){
             let correctAnswers = this.data.dropBoxes[a[k].id].elementsid;
             console.log("correct answer"+correctAnswers);
              for (var i=0;i<correctAnswers.length;i++){       
                for(var l=0;l<d.length;l++){
                  if(b[l].id==correctAnswers[i]){
                     a[k].appendChild(b[l].cloneNode(true));
                     a[k].classList.remove("answers-wrong");
                     a[k].classList.remove("answers-correct");
                  }
                }
              }  
           }
      }else if(this.dragAndDropQtype=="many-to-many"){

      }else if(this.dragAndDropQtype=="many-to-one"){
          for(var k=0;k<a.length;k++){
            let correctAnswers = this.data.dropBoxes[a[k].id].elementsid;
            for (var i=0;i<correctAnswers.length;i++){
              for(var l=0;l<b.length;l++){
                if(b[l].id==correctAnswers[i]){
                  a[k].appendChild(b[l]);
                  a[k].classList.remove("answers-wrong");
                  a[k].classList.remove("answers-correct");
                }
              }
            }  
          }
      }
    }

  }
  end(){
    this.callBack.emit({adaptive:true, result:true});
  }
  end_goback(){
    this.callBack.emit({adaptive:true, result:false});
  }
  createQuestion(getData){
    this.elementBoxSizeCal(getData.elements);
    getData.dropBoxes.forEach(element => {
      element.top=element.top+this.data.elementDropArea.top -this.border;
      element.left =element.left+this.data.elementDropArea.left -this.border;
    });
    this.dropBoxes =getData.dropBoxes;
    this.elements =getData.elements;
    return getData;
  }
  elementBoxSizeCal(elements){
    let getSlide:HTMLDivElement =<HTMLDivElement>document.getElementsByClassName("slide-view")[0];
    this.elementBoxSize.width=this.data.elementArea.width;
    this.elementBoxSize.height=this.data.elementArea.height;
    this.elementBoxSize.padding=this.data.elementArea.padding;
}
  ngOnDestroy(): void{
    this.subscriptions.forEach((subscription: Subscription) => {
        subscription.unsubscribe();
    });
  }

  private contentCenter(e,el){
      let boxwidth =el.style.width;
        boxwidth =boxwidth.replace("px","");
        boxwidth=Number(boxwidth);

        let boxHeight =el.style.height;
        boxHeight =Number(boxHeight.replace("px",""));

        let elementwidth =e.style.width;
        elementwidth =Number(elementwidth.replace("px",""));

        let elementHeight =e.style.height;
        elementHeight =Number(elementHeight.replace("px",""));

        let leftallign=(boxwidth-elementwidth)/2;
        let topallign=(boxHeight-elementHeight)/2;
        return[leftallign,topallign];
  }

  private slideScale(){
    let div:any = this.contentDiv;
    let divHeight=div.nativeElement.clientHeight;
    let imageHeight = this.data.mainImage.height +this.buttonGroup.height;
    let scaleHeight =divHeight/imageHeight;
    let divWidth =div.nativeElement.clientWidth;
    let imageWidth = this.data.mainImage.width;
    let scaleWidth =divWidth/imageWidth;
    this.contentDivWidth=divWidth;
    if(scaleHeight >scaleWidth){
      this.scale=scaleWidth;
      this.buttonScale =scaleWidth;
    }else{      
      this.buttonScale =scaleHeight ;
      this.scale=scaleHeight;
    }
    this.changeDetectorRef.markForCheck();
  }

  next(){
      this.callBack.emit('next');
  }
  back(){
    this.callBack.emit('back');
  }
  finished_btn(){
    this.callBack.emit('end');
  }
}


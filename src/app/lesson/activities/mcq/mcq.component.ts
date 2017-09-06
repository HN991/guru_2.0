import { Component, OnInit, Input, Output, EventEmitter,
ChangeDetectionStrategy, ViewChild, ChangeDetectorRef, ViewChildren, QueryList } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';
import { Subscription} from 'rxjs/Subscription';
import { PageService } from './../../../services/page.service';
import { MdCheckboxModule, MdCheckbox } from '@angular/material';

@Component({
  selector: 'app-mcq',
  templateUrl: './mcq.component.html',
  styleUrls: ['./mcq.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class McqComponent implements ContentComponentInterface, OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChild("contentDiv") contentDiv:HTMLDivElement;
  @ViewChildren('options') options: QueryList<MdCheckboxModule>;
  answerd:boolean = false;
  correctTick:boolean = false;
  correct = null;
  scale: number = 1;
  pattern: Array<Number>;
  review: boolean = false;
  // data.review = true;
  subscriptions: Array<Subscription> = []

  cssClasses: Array<String> = [];
  cssClasses2: Array<String> = [];

backImage:any ={
       "width": 86,
       "height": 86,
       "top": 1001,
       "left": 268
      }
nextImage:any= {
          "width": 86,
           "height": 86,
           "top": 1001,
           "left": 1788
}
finished:any= {
          "width": 206,
    "height": 207,
    "top": 992,
    "left": 1060
}
doneImage:any ={
    "width": 206,
    "height": 207,
    "top": 992,
    "left": 846
}
resetImage:any ={
    "width": 206,
    "height": 207,
    "top": 992,
    "left": 579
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
    }
  }
contentDivWidth:number =0;
 buttonScale :number=0;
userFeedback  =false;
  constructor(private pageService: PageService,private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit() {
    if(this.data.review){
      this.review = this.data.review;
      console.log(this.review);
    }
    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(()=> {        
          this.slideScale();
      },400);
    }));
    // console.log(this.data);
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.callBack.emit({loaded: true});
    });

    setTimeout(() => {
      this.slideScale();
    });
  }

  answer(i){
    this.answerd = i;
  }

  check(){
    this.correct = (this.answerd == this.data.correct);
  }

  reset_btn(){
    this.options.toArray().forEach((elem: any) => {elem.checked = false; });
  }

  done(){
    // this.end();
     this.checkAnswer();
    if(!this.review){
        if(this.userFeedback){
          this.end();
        }else{
          this.end_goback();
        }
    }
   
  }

  end(){
    this.callBack.emit({adaptive: true, result: true});
  }

  end_goback(){
    this.callBack.emit({adaptive: true, result: false});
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

  private slideScale(){
     let div:any = this.contentDiv;
     let divHeight=div.nativeElement.clientHeight;
     let imageHeight = 1288 +this.buttonGroup.height;

     let scaleHeight =divHeight/imageHeight;

     let divWidth =div.nativeElement.clientWidth;
     let imageWidth = 2048;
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


  doChange(event){
    let target = event.source;
    let checkedIndex = parseInt(target.value);
    this.correctTick = false;
    console.log("tick index is : " + checkedIndex + " Correct answer is : " + this.data.correct);
    if(checkedIndex == this.data.correct){
      this.correctTick = true;
      console.log("tick true");
    }
    this.options.toArray().forEach((elem: any) => {elem.checked = false;this.cssClasses[elem.value-1] = ""; this.cssClasses2[elem.value-1] = "";});
    target.checked = true;
    this.pattern.push(checkedIndex);
    
  }

  checkAnswer(){
    this.answerd = true;
    //let a =document.getElementsByClassName('answers');
    var i = 0;
    let answer = this.options.toArray().forEach((elem: any) => {
      if(elem.checked && elem.value != this.data.correct){
          // console.log('Answer is true : ' + `qanswers${elem.value}`);
          // let divToChange = document.getElementById(`qanswers${elem.value}`);
          // divToChange.className = "true-answer";
          if(this.review){
          this.cssClasses[i] = "wrong-answer";
          this.cssClasses[this.data.correct-1] = "true-answer";

          this.cssClasses2[i] = "wrong-answer-card";
          this.cssClasses2[this.data.correct-1] = "true-answer-card";
          // document.getElementById(`card${elem.value}`).classList.add('wrong-answer-card');
          // document.getElementById(`card${this.data.correct-1}`).classList.add('true-answer-card');

          }

      }
      else if(elem.checked && elem.value == this.data.correct){
        if(this.review){
        this.cssClasses[i] = "true-answer";

        this.cssClasses2[this.data.correct-1] = "true-answer-card";
        // document.getElementById(`card${elem.value}`).classList.add('true-answer-card');
        }
        this.userFeedback  =true;
      }
      i++;
    });
  }
correctAnswer(){
  this.answerd = true;
    //let a =document.getElementsByClassName('answers');
    var i = 0;
    let answer = this.options.toArray().forEach((elem: any) => {
      if( elem.value == this.data.correct){
        if(this.review){
        this.cssClasses[i] = "true-answer";

        this.cssClasses2[this.data.correct-1] = "true-answer-card";
        // document.getElementById(`card${elem.value}`).classList.add('true-answer-card');
        }
        this.userFeedback  =true;
      }
      i++;
    });
}
  cssClass(answerid,tick){
    return this.cssClasses[answerid];
    /*
    let cssClasses;
    if(this.answerd && tick){
      console.log("Answered to the question");
      if(answerid == this.data.correct){
        cssClasses = {
        'true-answer': true,
        }
      }
      else{
        cssClasses = {
        'wrong-answer': true,
        }
      }
      return cssClasses;
    }
    */
  }

  cssClass2(answerid){
    return this.cssClasses2[answerid];
  }

}

import { Component, OnInit, EventEmitter, Input, Output, ViewChild,
         ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';
import { DomSanitizer, SafeHtml, SafeUrl, SafeStyle } from '@angular/platform-browser';
import { Subscription} from 'rxjs/Subscription';
import { PageService } from './../../../services/page.service';


@Component({
  selector: 'app-short-answer',
  templateUrl: './short-answer.component.html',
  styleUrls: ['./short-answer.component.scss']
})
export class ShortAnswerComponent implements ContentComponentInterface,OnInit  {

@Input() data: any;
@Output() callBack:EventEmitter<Object> = new EventEmitter();
@ViewChild("contentDiv") contentDiv:HTMLDivElement;
scale:number =0.39;
subscriptions: Array<Subscription> = [];
finalfeedback:number=0;
review:any =false;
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

  constructor(private pageService: PageService,
    private changeDetectorRef: ChangeDetectorRef) {
       
     
     }

ngOnInit() {
    this.review=this.data.review;
    if(this.data.back){
        let back:HTMLElement =document.getElementById('backImage');
       // console.log(back.);
    }else{

    }
    if(this.data.next){
      let next:HTMLElement =document.getElementById('nextImage');
      
    }
    setTimeout(()=>{this.callBack.emit({loaded:true});});
      setTimeout(()=> {        
            this.slideScale();
        });
      this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
        setTimeout(()=> {        
            this.slideScale();
        },400);
      }));
}

private slideScale(){
     let div:any = this.contentDiv;
     let divHeight=div.nativeElement.clientHeight;
     let imageHeight = this.data.mainImage.height;
     let scaleHeight =divHeight/imageHeight;

     let divWidth =div.nativeElement.clientWidth;
     let imageWidth = this.data.mainImage.width;
     let scaleWidth =divWidth/imageWidth;

     if(scaleHeight >scaleWidth){
       this.scale=scaleWidth
     }else{
       this.scale=scaleHeight
     }
     this.changeDetectorRef.markForCheck();
}

private done_btn(){
   let a =document.getElementsByClassName("question-answers-box");
   let b =document.getElementsByClassName("question-feedback-box");
    for(var k=0;k<a.length;k++){
      let getuserFeedback:any = a[k];
      console.log(getuserFeedback.id);
      console.log(getuserFeedback.value);
      let setfeedback:any= b[k];
      if(this.data.answerBoxes[k].answer[0]==getuserFeedback.value){
        if(this.review){
          setfeedback.innerHTML='<img src="assets/question/short-answer/correct.png"/><div></div>';
        }
      }else{
        this.finalfeedback++;
         if(this.review){
            setfeedback.innerHTML='<img src="assets/question/short-answer/wrong.png"/><div>'+this.data.answerBoxes[k].answer[0]+'</div>';
         }
      }

    }
    if(!this.review){
      if(this.finalfeedback>0){
        this.end_goback();
      }else{
        this.end();
      }
    }
}
  end(){
    this.callBack.emit({adaptive:true, result:true});    
  }

  end_goback(){
    this.callBack.emit({adaptive:true, result:false});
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

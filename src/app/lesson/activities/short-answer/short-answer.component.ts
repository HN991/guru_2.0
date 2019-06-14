import { Component, OnInit, EventEmitter, Input, Output, ViewChild,
         ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';
import { DomSanitizer, SafeHtml, SafeUrl, SafeStyle } from '@angular/platform-browser';
import { Subscription} from 'rxjs';
import { PageService } from './../../../services/page.service';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'app-short-answer',
  templateUrl: './short-answer.component.html',
  styleUrls: ['./short-answer.component.scss']
})
export class ShortAnswerComponent implements ContentComponentInterface, OnInit  {

@Input() data: any;
@Output() callBack: EventEmitter<Object> = new EventEmitter();
@ViewChild('contentDiv', {static: false}) contentDiv: HTMLDivElement;
scale = 0.39;
subscriptions: Array<Subscription> = [];
finalfeedback = 0;
review: any = false;
backImage: any = {
       'width': 86,
       'height': 86,
       'top': 1001,
       'left': 268
      }
nextImage: any = {
          'width': 86,
           'height': 86,
           'top': 1001,
           'left': 1788
}
finished: any = {
          'width': 206,
    'height': 207,
    'top': 992,
    'left': 1060
}
doneImage: any = {
    'width': 206,
    'height': 207,
    'top': 992,
    'left': 846
}
resetImage: any = {
    'width': 206,
    'height': 207,
    'top': 992,
    'left': 579
}

buttonGroup: any = {
    width : 2048,
    height : 292,
    back : { width : 132,
            height : 132,
            top: 120,
            left: 615
    },
    next : { width : 132,
            height : 132,
            top: 120,
            left: 1301
    },
    confirm : { width : 177,
            height : 177,
            top: 76 ,
            left: 814
    },
    correctAnswer: { width : 177,
            height : 177,
            top: 76,
            left: 1058
    },
     skip: { width : 132,
            height : 132,
            top: 114,
            left: 1857
    },
    alert: {
      left: 700
    }
  }
contentDivWidth = 0;
backImagesrc = '';
correctImagesrc = '';
buttonScale = 0;

  constructor(
    private pageService: PageService,
    private changeDetectorRef: ChangeDetectorRef,
    public messageService: MessageService
  ) {
       this.correctImagesrc = 'assets/question/buttonGroup/theme1/correctAnswerDisable.png';

     }

ngOnInit() {
  if (this.data.back) {
      this.backImagesrc = 'assets/question/buttonGroup/theme1/backDisable.png';
    } else {
      this.backImagesrc = 'assets/question/buttonGroup/theme1/back.png';
    }
    this.review = this.data.review;
   if (!this.data.background) {
      this.data.background = 'background1';
    }
    setTimeout(() => {this.callBack.emit({loaded: true}); });
      setTimeout(() => {
            this.slideScale();
        });
      this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
        setTimeout(() => {
            this.slideScale();
        }, 400);
      }));
}

ngOnDestroy() {
  this.subscriptions.forEach(element => {
    element.unsubscribe();
  });
}

private slideScale() {
     const div: any = this.contentDiv;
     const divHeight = div.nativeElement.clientHeight;
     const imageHeight = this.data.mainImage.height + this.buttonGroup.height;

     const scaleHeight = divHeight / imageHeight;

     const divWidth = div.nativeElement.clientWidth;
     const imageWidth = this.data.mainImage.width;
     const scaleWidth = divWidth / imageWidth;
     this.contentDivWidth = divWidth;
     if (scaleHeight > scaleWidth) {
       this.scale = scaleWidth;
       this.buttonScale = scaleWidth;
     } else {

       this.buttonScale = scaleHeight ;
       this.scale = scaleHeight;

     }
     this.changeDetectorRef.markForCheck();
  }

done_btn() {
   const a = document.getElementsByClassName('question-answers-box');
   const b = document.getElementsByClassName('question-feedback-box');
   let checkEmptyFeedBack = false;
   for (let k = 0; k < a.length; k++) {
        const getuserFeedback: any = a[k];
        if (getuserFeedback.value  == '') {
            checkEmptyFeedBack = true;
            break;

        }
   }
   if (!checkEmptyFeedBack) {
      for (let k = 0; k < a.length; k++) {
        const getuserFeedback: any = a[k];
        const setfeedback: any = b[k];
        if (getuserFeedback.value  != '') {

          const arrayDiff  = this.data.answerBoxes[k].answer.find(function(element) { return element == getuserFeedback.value});
          if (arrayDiff !== undefined) {
            if (this.review) {
              setfeedback.innerHTML = '<img src="assets/question/short-answer/correct.png"/><div></div>';
            }
          } else {
            this.finalfeedback++;
            if (this.review) {
                setfeedback.innerHTML = '<img src="assets/question/short-answer/wrong.png"/>';
          // <div>'+this.data.answerBoxes[k].answer[0]+'</div>
          }
          }
        }
      }

      if (!this.review) {
        if (this.finalfeedback > 0) {
          this.end_goback();
        } else {
          this.end();
        }
      } else {
        this.correctImagesrc = 'assets/question/buttonGroup/theme1/correctAnswer.png';
      }
    } else {

          const c = document.getElementById('confirm-alert');
          c.classList.add ('button-groups-alert-view');
          c.classList.remove ('button-groups-alert');

          setTimeout(() => {
            c.classList.remove ('button-groups-alert-view');
            c.classList.add ('button-groups-alert');
          }, 1000);

    }

}

correct_answer() {
   const a = document.getElementsByClassName('question-answers-box');
   const b = document.getElementsByClassName('question-feedback-box');
   let checkEmptyFeedBack = false;
   for (let k = 0; k < a.length; k++) {
        const getuserFeedback: any = a[k];
        if (getuserFeedback.value  == '') {
            checkEmptyFeedBack = true;
            break;

        }
        b[k].innerHTML = '';
   }
   if (!checkEmptyFeedBack) {
      for (let k = 0; k < a.length; k++) {
        const getuserFeedback: any = a[k];
        const setfeedback: any = b[k];
        getuserFeedback.value = this.data.answerBoxes[k].answer[0];
        getuserFeedback.disabled = true;
        // if(getuserFeedback.value  !=""){
        //   if(this.data.answerBoxes[k].answer[0]==getuserFeedback.value){
        //     if(this.review){

        //     }
        //   }else{
        //     this.finalfeedback++;
        //     if(this.review){
        //         setfeedback.innerHTML='<img src="assets/question/short-answer/wrong.png"/>';
        //   //<div>'+this.data.answerBoxes[k].answer[0]+'</div>
        //   }
        //   }
        // }
      }
    }
}
  end() {
    this.callBack.emit({adaptive: true, result: true});
  }

  end_goback() {
    this.callBack.emit({adaptive: true, result: false});
  }

  next() {
      this.callBack.emit('next');
  }
  back() {
    this.callBack.emit('back');
  }
  finished_btn() {
    this.callBack.emit('end');
  }
}

import { Component, OnInit, Input, Output, EventEmitter,
ChangeDetectionStrategy, ViewChild, ChangeDetectorRef, ViewChildren, QueryList } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';
import { Subscription} from 'rxjs';
import { PageService } from './../../../services/page.service';
import { MatCheckboxModule } from '@angular/material';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'app-mcq',
  templateUrl: './mcq.component.html',
  styleUrls: ['./mcq.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class McqComponent implements ContentComponentInterface, OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChild('contentDiv', {static: false}) contentDiv: HTMLDivElement;
  @ViewChildren('options') options: QueryList<MatCheckboxModule>;
  answerd = false;
  correctTick = false;
  clickedcorrect: Array<boolean> = [];
  correct = null;
  scale = 1;
  pattern: Array<Number>;
  review = false;
  // data.review = true;
  subscriptions: Array<Subscription> = []

  cssClasses: Array<String> = [];
  cssClasses2: Array<String> = [];

mainImage: any = {
    width: 2048,
    height: 1288
};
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
    }
  }
contentDivWidth = 0;
buttonScale = 0;
userFeedback  = false;
correctImagesrc;
backImagesrc;
  constructor(private pageService: PageService, private changeDetectorRef: ChangeDetectorRef, public messageService: MessageService) {
    this.correctImagesrc = 'assets/question/buttonGroup/theme1/correctAnswerDisable.png';
  }

  ngOnInit() {
    if (!this.data.background) {
      this.data.background = 'background1';
    }
    if (this.data.back) {
      this.backImagesrc = 'assets/question/buttonGroup/theme1/backDisable.png';
    } else {
      this.backImagesrc = 'assets/question/buttonGroup/theme1/back.png';
    }
    if (this.data.review) {
      this.review = this.data.review;
      console.log(this.review);
    }
    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(() => {
          this.slideScale();
      }, 400);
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

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  reset_btn() {
    this.options.toArray().forEach((elem: any) => {elem.checked = false; });
  }

  done() {
    // this.end();
     this.checkAnswer();
    if (!this.review) {
        if (this.userFeedback) {
          this.end();
        } else {
          this.end_goback();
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

  private slideScale() {
    const div: any = document.querySelector('.slide-view');
    //const div: any = this.contentDiv;
    const divHeight = div.clientHeight - 20;
    const imageHeight = 1288 + this.buttonGroup.height;

    const scaleHeight = divHeight / imageHeight;

    const divWidth = div.clientWidth - 20;
    const imageWidth = 2048;
    const scaleWidth = divWidth / imageWidth;
    this.contentDivWidth = divWidth;

    const cdiv: any = document.querySelector('#contentDiv');
    
    if (scaleHeight > scaleWidth) {
      this.scale = scaleWidth;
      this.buttonScale = scaleWidth;
    } else {
      this.buttonScale = scaleHeight ;
      this.scale = scaleHeight;
    }

    cdiv.style.width = divWidth + 'px';

    this.changeDetectorRef.markForCheck();
  }


  doChange(event) {
    const target = event.source;
    const checkedIndex = parseInt(target.value);
    this.correctTick = false;
    console.log('tick index is : ' + checkedIndex + ' Correct answer is : ' + this.data.correct);
    if (checkedIndex == this.data.correct) {
      this.correctTick = true;
      console.log('tick true');
    }
    this.options.toArray().forEach((elem: any) => {elem.checked = false; this.cssClasses[elem.value - 1] = ''; this.cssClasses2[elem.value - 1] = ''; this.clickedcorrect[elem.value - 1] = false; });
    target.checked = true;
    this.pattern.push(checkedIndex);

  }

  checkAnswer() {
    this.correctImagesrc = 'assets/question/buttonGroup/theme1/correctAnswer.png';
    let i = 0;
    const answer = this.options.toArray().forEach((elem: any) => {
      if (elem.checked && elem.value != this.data.correct) {
          this.answerd = true;
          console.log('wrong');
          if (this.review) {
            this.cssClasses[i] = 'wrong-answer';
            this.cssClasses2[i] = 'wrong-answer-card';
          } else {
             this.end_goback()
          }
      } else if (elem.checked && elem.value == this.data.correct) {
          this.answerd = true;
          console.log('correct');
          if (this.review) {
            this.cssClasses[i] = 'true-answer';
            this.cssClasses2[this.data.correct - 1] = 'true-answer-card';
          } else {
            this.end();
          }
          this.userFeedback  = true;
      }
      i++;
    });
    if (!this.answerd) {
        const c = document.getElementById('confirm-alert');
         c.classList.add ('button-groups-alert-view');
         c.classList.remove ('button-groups-alert');

        setTimeout(() => {
           c.classList.remove ('button-groups-alert-view');
           c.classList.add ('button-groups-alert');
        }, 1000);
    }
  }
correctAnswer() {
    let i = 0;
    const answer = this.options.toArray().forEach((elem: any) => {
      if (this.review && this.answerd) {
        if (elem.checked && elem.value == this.data.correct) {
          this.cssClasses[i] = 'true-answer';
          this.cssClasses2[this.data.correct - 1] = 'true-answer-card';
        } else if (elem.checked && elem.value != this.data.correct) {
          this.cssClasses[i] = 'wrong-answer';
          this.cssClasses2[i] = 'wrong-answer-card';
          this.cssClasses[this.data.correct - 1] = 'true-answer';
          this.cssClasses2[this.data.correct - 1] = 'true-answer-card';
          elem.checked = false;
          this.clickedcorrect[i] = true;
        }
        if (elem.value == this.data.correct) {
          elem.checked = true;
        }
          this.userFeedback  = true;
      }
      i++;
    });
}
  cssClass(answerid, tick) {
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

  cssClass2(answerid) {
    return this.cssClasses2[answerid];
  }

  clickCard(cardid) {
    this.options.toArray().forEach((elem: any) => {elem.checked = false; this.cssClasses[elem.value - 1] = ''; this.cssClasses2[elem.value - 1] = ''; });
    console.log('clicked card');
    const answer = this.options.toArray().forEach((elem: any) => {
      if (elem.value == cardid) {
        elem.checked = true;
      }
    });
  }

}

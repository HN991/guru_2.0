import {
  Component, OnInit, Input, Output, EventEmitter,
  ChangeDetectionStrategy, AfterViewInit, ViewChild, ChangeDetectorRef, OnDestroy
} from '@angular/core';
import {ContentComponentInterface, ContentDirective, ContentItem} from '../../contents';
import {Subscription} from 'rxjs';
import {PageService} from './../../../services/page.service';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'app-yes-no-type2',
  templateUrl: './yes-no-type2.component.html',
  styleUrls: ['./yes-no-type2.component.scss']
})
export class YesNoType2Component implements ContentComponentInterface, OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChild('contentDiv', {static: false}) contentDiv: HTMLDivElement;
  answerd;
  correct = null;
  customcss: CSS;
  padding: any = {
    left: 50,
    top: 0
  };
  scale = 0.39
review = false;
  mainImage: any = {
    width: 2048,
    height: 1288
  };
  qpos: any = {
    width: 1445,
    height: 449,
    top: 325,
    left: 0,
  };
feedbackArea: any = {
    width: 1445,
    height: 100,
    top: 774,
    left: 0,
  };
  yes: any = {
    width: 227,
    height: 227,
   // top: 500,
  };
  correctbtn: any = 'assets/question/yes-no2/responsfeedback.png';
  no: any = {
    width: 227,
    height: 227,
  //  top: 500,
  };

backImage: any = {
       'width': 86,
       'height': 86,
       'top': 1001,
       'left': 268
      };
nextImage: any = {
          'width': 86,
           'height': 86,
           'top': 1001,
           'left': 1788
};
finished: any = {
          'width': 206,
    'height': 207,
    'top': 992,
    'left': 1060
};
doneImage: any = {
    'width': 206,
    'height': 207,
    'top': 992,
    'left': 846
};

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
  };

  answerButtons: any = {
    width: 803,
    height: 304,
    left: {
      top: 781,
      left: 186
    },
    right: {
      top: 781,
      left: 1059
    }
  }

  contentDivWidth = 0;
  buttonScale = 0;
  subscriptions: Array<Subscription> = []
  backImagesrc = '';
enebleconfirmbtn = false;
eneblecorrectans = false;
rightButtonoverlay = '';
leftButtonoverlay = '';
leftButton;
rightButton;

  constructor(private changeDetectorRef: ChangeDetectorRef, private pageService: PageService, public messageService: MessageService) {
    this.leftButton = 'assets/question/yes-no2/default-left.png';
    this.rightButton = 'assets/question/yes-no2/default-right.png';
  }

  ngOnInit() {
    if (!this.data.background) {
      this.data.background = 'background2';
    }
    if (this.data.back) {
      this.backImagesrc = 'assets/question/buttonGroup/theme1/backDisable.png';
    } else {
      this.backImagesrc = 'assets/question/buttonGroup/theme1/back.png';
    }
    console.log(this.answerButtons.left.top);
    this.review = this.data.review
    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(() => {
        this.slideScale();
      }, 400);
    }));
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.slideScale();
    });

  }

  // answer(i) {
  //   this.answerd = i;
  // }

done_btn(side) {
    this.eneblecorrectans = true;
    if (!this.review) {
      if (this.correct) {
        this.end_goback();
      } else {
        this.end();
      }
    } else {
      // let a =document.getElementById('feedbackArea');
      console.log(this.correct);
     if (this.correct) {
           this.correctbtn = 'assets/question/yes-no2/correct.png';
        // a.innerHTML="ඔබ නිවැරදියි";
      } else {
       this.correctbtn = 'assets/question/yes-no2/wrong.png';
        // a.innerHTML="කණගාටුයි  ඔබේ පිළිතුර වැරදියි";
      }
    }
}


  check(i) {
    this.leftButton = 'assets/question/yes-no2/default-left.png';
    this.rightButton = 'assets/question/yes-no2/default-right.png';
    console.log(i);
    this.correct = (i == this.data.correct);
    if (i == 0) {
         this.leftButton = 'assets/question/yes-no2/click-left.png';
    } else {
          this.rightButton = 'assets/question/yes-no2/click-right.png';
    }
    this.enebleconfirmbtn = true;
   // console.log(this.correct);
    // this.done_btn(side);
  }
  correct_ans() {
    this. correctbtn = 'assets/question/yes-no2/responsfeedback.png';
    if ( this.data.correct == 1) {
         this.rightButtonoverlay = 'assets/question/yes-no2/right-correct.png';
    } else {
          this.leftButtonoverlay = 'assets/question/yes-no2/left-correct.png';
    }
  }

  private slideScale() {
     const div: any = this.contentDiv;
     const divHeight = div.nativeElement.clientHeight;
     const imageHeight = this.mainImage.height + this.buttonGroup.height;

     const scaleHeight = divHeight / imageHeight;

     const divWidth = div.nativeElement.clientWidth;
     const imageWidth = this.mainImage.width;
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

  ngOnDestroy(): void {
    this.subscriptions.forEach((subscription: Subscription) => {
      subscription.unsubscribe();
    });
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

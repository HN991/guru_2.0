import {
  Component, OnInit, Input, Output, EventEmitter,
  ChangeDetectionStrategy, AfterViewInit, ViewChild, ChangeDetectorRef, OnDestroy
} from '@angular/core';
import {ContentComponentInterface, ContentDirective, ContentItem} from '../../contents';
import {Subscription} from 'rxjs/Subscription';
import {PageService} from './../../../services/page.service';
@Component({
  selector: 'app-yes-no-type2',
  templateUrl: './yes-no-type2.component.html',
  styleUrls: ['./yes-no-type2.component.scss']
})
export class YesNoType2Component implements ContentComponentInterface, OnInit {
  @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChild("contentDiv") yesnocontent: HTMLDivElement;
  answerd;
  correct = null;
  customcss: CSS;
  padding: any = {
    left: 50,
    top: 0
  };
  scale: number = 0.39

  mainImage: any = {
    width: 2048,
    height: 1288
  };
  qpos: any = {
    width: 1445,
    height: 449,
    top: 500,
    left: 0,
  };

  resetImage: any = {
    width: 227,
    height: 227,
    top: 500,
  };

  doneImage: any = {
    width: 227,
    height: 227,
    top: 500,
  };


  subscriptions: Array<Subscription> = []

  constructor(private changeDetectorRef: ChangeDetectorRef, private pageService: PageService) {
  }

  ngOnInit() {
    console.log("DSdsadsa");
    console.log(this.data);
    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(() => {
        this.slideScale();
      }, 400);
    }));
  }

  ngAfterViewInit() {
    // setTimeout(() => {
    //   this.slideScale();
    // });

  }

  answer(i) {
    this.answerd = i;
  }

  check(i) {
    console.log(i);
    this.correct = (this.answerd == this.data.correct);
    this.callBack.emit({adaptive: true, result: this.correct});
  }

  // end() {
  //   this.callBack.emit({adaptive: true, result: true});
  // }
  //
  // end_goback() {
  //   this.callBack.emit({adaptive: true, result: false});
  // }

  private slideScale() {
    let div: any = this.yesnocontent;
    let divHeight = div.nativeElement.clientHeight;
    let imageHeight = this.mainImage.height;
    let scaleHeight = divHeight / imageHeight;

    let divWidth = div.nativeElement.clientWidth;
    let imageWidth = this.mainImage.width;
    let scaleWidth = divWidth / imageWidth;

    if (scaleHeight > scaleWidth) {
      this.scale = scaleWidth;
    } else {
      this.scale = scaleHeight;
    }
    this.changeDetectorRef.markForCheck();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((subscription: Subscription) => {
      subscription.unsubscribe();
    });
  }


}

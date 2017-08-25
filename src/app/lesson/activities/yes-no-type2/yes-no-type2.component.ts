import { Component, OnInit, Input, Output, EventEmitter,
ChangeDetectionStrategy, AfterViewInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';

@Component({
  selector: 'app-yes-no-type2',
  templateUrl: './yes-no-type2.component.html',
  styleUrls: ['./yes-no-type2.component.scss']
})
export class YesNoType2Component  implements ContentComponentInterface, OnInit {

   @Input() data: any;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChild("yesnocontent") yesnocontent:HTMLDivElement;
  answerd;
  correct = null;
  scale:number =0.39

  constructor(private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit() {
    console.log("DSdsadsa");
    console.log(this.data);
    setTimeout(() => {
      this.slideScale();
    }, 400);
  }
  ngAfterViewInit() {

    setTimeout(() => {
      this.callBack.emit({loaded: true});
      this.slideScale();
    });
  }

  answer(i){
    this.answerd = i;
  }

  check(){
    this.correct = (this.answerd == this.data.data.correct);
  }

  end(){
    this.callBack.emit({adaptive: true, result: true});
  }

  end_goback(){
    this.callBack.emit({adaptive: true, result: false});
  }

  private slideScale(){
    let div:any = this.yesnocontent;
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

}

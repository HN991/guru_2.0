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
  answerd;
  correct = null;
  scale: number = 1;
  pattern: Array<Number>;
  review: boolean = false;
  // data.review = true;
  subscriptions: Array<Subscription> = []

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
  }

  end(){
    this.callBack.emit({adaptive: true, result: true});
  }

  end_goback(){
    this.callBack.emit({adaptive: true, result: false});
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

  doChange(event){
    let target = event.source;
    let checkedIndex = parseInt(target.value);
    this.options.toArray().forEach((elem: any) => {elem.checked = false; });
    target.checked = true;
    this.pattern.push(checkedIndex);
  }

  checkAnswer(){
    let answer = this.options.toArray().forEach((elem: any) => {
      if(elem.checked){
        console.log(elem.value);
        if(elem.value == this.data.correct){
          console.log('Answer is true');
        }
        else{
          console.log('Answer is wrong. Data are : ' + this.data.correct);
        }
      }
    });
  }

}

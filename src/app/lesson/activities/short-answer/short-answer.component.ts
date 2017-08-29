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

  constructor(private pageService: PageService,
    private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit() {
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

  end(){
    this.callBack.emit({adaptive:true, result:true});    
  }

  end_goback(){
    this.callBack.emit({adaptive:true, result:false});
  }

}

import { Component, OnInit, EventEmitter, Input, Output, ViewChild,
         ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';
import { DomSanitizer, SafeHtml, SafeUrl, SafeStyle } from '@angular/platform-browser';
import { Subscription} from 'rxjs/Subscription';
import { PageService } from './../../../services/page.service';
import { MessageService} from '../../../services/message.service';
/*import { DeviceMotion, DeviceMotionAccelerationData, 
  DeviceMotionAccelerometerOptions } from '@ionic-native/device-motion';
*/
declare var navigator;

@Component({
  selector: 'app-yes-no',
  templateUrl: './yes-no.component.html',
  styleUrls: ['./yes-no.component.scss'],
  //changeDetection: ChangeDetectionStrategy.OnPush
})
export class YesNoComponent implements ContentComponentInterface,OnInit {
  
  @Input() data: any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();
  @ViewChild("contentDiv") contentDiv:HTMLDivElement;
  orientation:any = {timestamp:0,x:0,y:0,z:0};
  rotate = this.sanitization.bypassSecurityTrustStyle("rotateZ(0deg)")

  qbg = this.sanitization.bypassSecurityTrustStyle("url(assets/question/yes-no/bg_normal.png)")
  subscriptions: Array<Subscription> = [];
  response = {
    "y_top" : 295,
    "y_left" : 134,
    "n_top" : 295,
    "n_left" : 526
   };

   hammer = {
     "top" : 493.53,
     "left" : 913.86,
     "rotation" : this.sanitization.bypassSecurityTrustStyle("rotateZ(0deg)"),
     "width" : 226,
     "height" : 702
   }

   hammernail = {
     "top" : 440,
     "left" : 960,
     "width" : 132,
     "height" : 147
   }

   qcontainer = {
     "top" : 156,
     "left" : 276,
     "image" : this.sanitization.bypassSecurityTrustStyle("url(assets/question/yes-no/qcontainer.png)"),
    //  "width" : "240",
    //  "height" : "240"
     "width" : 1512,
     "height" : 512
   }

   container = {
     "height" : 1288,
     "width" : 2048
   }

   bell = {
     "width" : 271,
     "height" : 286,
     "y_class" : "",
     "y_top" : 869.23,
     "y_left" : 361.54,
     "n_class" : "",
     "n_top" : 869.23,
     "n_left" : 1415.74,
   }
   
   ball = {
      "width" : 68,
     "height" : 68,
     "y_top" : 796.79,
     "y_left" : 461.538,
     "y_image":"ball-black.png",
     "n_top" : 796.79,
     "n_left" :1515.38,
     "n_image":"ball-black.png",
   }

   donebtn ={
     "width" : 196,
     "height" : 196,
     "top" : 1034,
     "left" : 1792
   }

   qtext ={
     "top" : 0,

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
  };
   scale:number =0.39;
   finallAnswer:boolean= false;

  constructor(
    //private deviceMotion: DeviceMotion
    private sanitization:DomSanitizer,
    private pageService: PageService,
    private changeDetectorRef: ChangeDetectorRef,
    public messageService: MessageService
    ) {
    if (window['DeviceOrientationEvent']) window.addEventListener('deviceorientation', 
      (eventData:any)=>this.deviceOrientationHandler(eventData), false);
  };

  oriantation = {alpha:0, beta:0, gamma:0}

  ngOnInit(){
     setTimeout(()=>{this.callBack.emit({loaded:true});});
     setTimeout(()=> {        
          this.slideScale();
      });
    this.subscriptions.push(this.pageService.fullscreen.subscribe((val: boolean) => {
      setTimeout(()=> {        
          this.slideScale();
      },400);
    }));
    //this.scale();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }
  
  //scale(){
    // var width = 2048;
    // var height = 1288;

    // var nh = 480;
    // var nw = Math.round(width * nh /height);

    // this.container = {
    //  "height" : nh + "px",
    //  "width" : nw + "px"
    // }

    // var bw = 271;
    // bw = bw * nh / height;
    // this.bell.width = bw +"px";
    // this.hammer.width =(226 * nh / height) +"px";
  
 // }

  private slideScale(){
     let div:any = this.contentDiv;
     let divHeight=div.nativeElement.clientHeight;
     let imageHeight = this.container.height;
     let scaleHeight =divHeight/Number(imageHeight);

     let divWidth =div.nativeElement.clientWidth;
     let imageWidth = this.container.width;
     let scaleWidth =divWidth/Number(imageWidth);

     if(scaleHeight >scaleWidth){
       this.scale=scaleWidth
     }else{
       this.scale=scaleHeight
     }
    this.changeDetectorRef.markForCheck();
  }

  deviceOrientationHandler(evt:any) {
    /*this.oriantation.alpha =  evt.alpha;
    this.oriantation.beta =  evt.beta;
    this.oriantation.gamma =  evt.gamma;
    */
    
    if (evt.gamma){
      let newhammerHight = Number(this.hammer.height)*Number(this.scale);
      let newhammerwidth =Number(this.hammer.width)*Number(this.scale);
      let newBellR = (Number(this.bell.width)*this.scale/2);
      let tan =(newBellR+newhammerwidth)/newhammerHight
      let maxY = Math.atan(tan);
      maxY =maxY*180/Math.PI;
      var gamma = evt.gamma;

      if(window.innerHeight < window.innerWidth){
          gamma = evt.beta;
      }
      
      //this.orientation.x = evt.beta.toFixed(2);
      this.orientation.y = (gamma).toFixed(2);
      if(this.orientation.y<-maxY){
        this.orientation.y = -maxY;
        this.bell.y_class = "";
        this.bell.n_class = "bell shake";
        this.ball.n_image = "ball-green.png";
        this.ball.y_image = "ball-black.png";
         if(this.data.correct =="no"){
                this.finallAnswer =true;
        }
      }else if(this.orientation.y>maxY){
        this.orientation.y = maxY;
        this.bell.y_class = "bell shake";
        this.bell.n_class = "";
        this.ball.y_image = "ball-green.png";
        this.ball.n_image = "ball-black.png";
        if(this.data.correct =="yes"){
                this.finallAnswer =true;
        }
      }else{
       // this.bell.n_class = "";
       // this.bell.y_class = "";
       // this.ball.y_image = "ball-black.png";
       // this.ball.n_image = "ball-black.png";
       // this.finallAnswer =false;
        
      }
      this.hammer.rotation = this.sanitization.bypassSecurityTrustStyle("rotateZ("+ (this.orientation.y * -1) + "deg)")
      console.log(this.hammer.rotation);
    //this.orientation.z = evt.alpha.toFixed(2);
    }
  }

  bellClick(feedback){
      if(feedback =="yes"){
        this.bell.n_class = "";
        this.bell.y_class = "bell shake";
          this.ball.y_image = "ball-green.png";
          this.ball.n_image = "ball-black.png";
      }else{
        this.bell.y_class = "";
        this.bell.n_class = "bell shake";
        this.ball.y_image = "ball-black.png";
        this.ball.n_image = "ball-green.png";
      }
        if(this.data.correct ==feedback){
                this.finallAnswer =true;
        }else{
          this.finallAnswer =false;
        }
  }
 done(){
   if(this.finallAnswer){
      this.end();
   }else{
     this.end_goback()
   }
    
 }
 next(){
      this.callBack.emit('next');
  }
  back(){
    this.callBack.emit('back');
  }
  end(){
    this.callBack.emit({adaptive:true, result:true});    
  }

  end_goback(){
    this.callBack.emit({adaptive:true, result:false});
  }
}
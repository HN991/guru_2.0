import { Component, OnInit ,EventEmitter,Input, Output,} from '@angular/core';
import { ContentComponentInterface, ContentDirective, ContentItem }    from '../../contents';
import {
    DomSanitizer,
    SafeHtml,
    SafeUrl,
    SafeStyle
} from '@angular/platform-browser';
/*import { DeviceMotion, DeviceMotionAccelerationData, 
  DeviceMotionAccelerometerOptions } from '@ionic-native/device-motion';
*/
declare var navigator;

@Component({
  selector: 'app-yes-no',
  templateUrl: './yes-no.component.html',
  styleUrls: ['./yes-no.component.scss']
})
export class YesNoComponent implements ContentComponentInterface,OnInit {
  
  @Input() data: any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter();

  orientation:any = {timestamp:0,x:0,y:0,z:0};
  rotate = this.sanitization.bypassSecurityTrustStyle("rotateZ(0deg)")

  qbg = this.sanitization.bypassSecurityTrustStyle("url(./assets/question/yes-no/bg_normal.png)")

  response = {
    "y_top" : "295px",
    "y_left" : "526px",
    "n_top" : "295px",
    "n_left" : "134px"
   };

   hammer = {
     "top" : "210px",
     "left" : "338px",
     "rotation" : this.sanitization.bypassSecurityTrustStyle("rotateZ(0deg)"),
     "width" : "0px"
   }

   qcontainer = {
     "top" : "60px",
     "left" : "262px",
     "image" : this.sanitization.bypassSecurityTrustStyle("url(./assets/question/yes-no/qcontainer.png)"),
     "width" : "240px",
     "height" : "240px"
   }

   container = {
     "height" : "480px",
     "width" : "1024px"
   }

   bell = {
     "width" : "0px",
     "y_class" : "",
     "n_class" : ""
   }
   
   ball = {
     "width" : "28px",
     "y_top" : "225px",
     "y_left" : "566px",
     "y_image":"ball-black.png",
     "n_top" : "225px",
     "n_left" : "166px",
     "n_image":"ball-black.png",
   }

  constructor(
    //private deviceMotion: DeviceMotion
    private sanitization:DomSanitizer
    ) {
    if (window['DeviceOrientationEvent']) window.addEventListener('deviceorientation', 
      (eventData:any)=>this.deviceOrientationHandler(eventData), false);
  };

  oriantation = {alpha:0, beta:0, gamma:0}

  ngOnInit(){
     setTimeout(()=>{this.callBack.emit({loaded:true});});
    this.scale();
  }

  scale(){
    var width = 2048;
    var height = 1288;

    var nh = 480;
    var nw = Math.round(width * nh /height);

    this.container = {
     "height" : nh + "px",
     "width" : nw + "px"
    }

    var bw = 271;
    bw = bw * nh / height;
    this.bell.width = bw +"px";
    this.hammer.width =(226 * nh / height) +"px";
  }

  deviceOrientationHandler(evt:any) {
    this.oriantation.alpha =  evt.alpha;
    this.oriantation.beta =  evt.beta;
    this.oriantation.gamma =  evt.gamma;
    
    if (evt.gamma){
      let maxY = 34;
      var gamma = evt.gamma;

      /*if(window.innerHeight > window.innerWidth){
          gamma = gamma - 90;
      }*/
      
      //this.orientation.x = evt.beta.toFixed(2);
      this.orientation.y = (gamma).toFixed(2);
      if(this.orientation.y<-maxY){
        this.orientation.y = -maxY;
        this.bell.y_class = "";
        this.bell.n_class = "bell shake";
        this.ball.n_image = "ball-green.png";
        this.ball.y_image = "ball-black.png";
      }else if(this.orientation.y>maxY){
        this.orientation.y = maxY;
        this.bell.y_class = "bell shake";
        this.bell.n_class = "";
        this.ball.y_image = "ball-green.png";
        this.ball.n_image = "ball-black.png";
      }else{
        this.bell.n_class = "";
        this.bell.y_class = "";
        this.ball.y_image = "ball-black.png";
        this.ball.n_image = "ball-black.png";
      }
      this.hammer.rotation = this.sanitization.bypassSecurityTrustStyle("rotateZ("+ (this.orientation.y * -1) + "deg)")
      console.log(this.hammer.rotation);
    //this.orientation.z = evt.alpha.toFixed(2);
    }
  }
 done(){
    this.end();
 }

  end(){
    this.callBack.emit({adaptive:true, result:true});    
  }

  end_goback(){
    this.callBack.emit({adaptive:true, result:false});
  }
}
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef,
  OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef ,ComponentFactoryResolver} from '@angular/core';
import { Headers, Http }                from '@angular/http';

import { InteractiveDBService }  from '../../services/interactive.dbservice.service';
import 'rxjs/Rx';
import { ContentComponentInterface, ContentDirective, ContentItem }  from './../contents';
import { DragAndDropComponent }         from './../activities/drag-and-drop/drag-and-drop.component';
import { YesNoComponent }               from './../activities/yes-no/yes-no.component';
import { YesNoType2Component }               from './../activities/yes-no-type2/yes-no-type2.component';
import { McqComponent }                 from './../activities/mcq/mcq.component';
import { ShortAnswerComponent }                 from './../activities/short-answer/short-answer.component';
import { LearningPointsService }                 from './../../services/learning-points.service';

@Component({
  selector: 'app-interactive',
  templateUrl: './interactive.component.html',
  styleUrls: ['./interactive.component.scss'],
  //changeDetection: ChangeDetectionStrategy.OnPush
})
export class InteractiveComponent implements ContentComponentInterface, OnDestroy {
  @Input() data: any;
  questionnumber :number=0;
  // @Input() c_chapter;
  // @Input() c_unit;
  // @Input() c_lesson;
  // @Input() currentSlide;
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @ViewChild(ContentDirective) ContetnHost: ContentDirective;

  subscriptions = [];
  currentModule;
  loaded = false;
  private currentComponent:any;
  Qid="";
  //private questionBankService: InteractiveDBService;

  constructor(public http: Http, 
    private changeRef:ChangeDetectorRef,
    private _componentFactoryResolver: ComponentFactoryResolver,
    private interactiveDBService: InteractiveDBService,
    private learningPointsService: LearningPointsService) { }

  ngOnInit() {
    console.log(this.data);
    setTimeout(()=>{this.callBack.emit({loaded:true});});
    this.loadInteractive();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  loadComponent(item: ContentItem) {
    const componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
    const viewContainerRef = this.ContetnHost.viewContainerRef;
    viewContainerRef.clear();
    const componentRef = viewContainerRef.createComponent(componentFactory);
    const ref: any = (<ContentComponentInterface>componentRef.instance);
    this.currentComponent = ref;
    ref.data = item.data;
    this.loaded = false;
    ref.callBack.subscribe((_data) => {this.viewCallBack(_data); });
    this.changeRef.markForCheck();
  }

  loadInteractive(){
      console.log('Found Interactive');
            var _qtype="";
      if(this.data.c_chapter==1 &&  this.data.c_unit==1 && this.data.c_lesson==1 && this.data.currentSlide==1){
_qtype="dnd";
      }else if(this.data.c_chapter==1 &&  this.data.c_unit==1 && this.data.c_lesson==1 && this.data.currentSlide==2){
_qtype="yesno";
      }else if(this.data.c_chapter==1 &&  this.data.c_unit==1 && this.data.c_lesson==1 && this.data.currentSlide==3){
_qtype="mcq";
      }else if(this.data.c_chapter==1 &&  this.data.c_unit==1 && this.data.c_lesson==1 && this.data.currentSlide==4){
_qtype="shortanswer";
      }else{
        return false
      }
      this.interactiveDBService.find(_qtype)
      .then((res: any) => {
        console.log(res);
        const quizes = res.docs;

        if (quizes && quizes.length > 0){

          //pick a random one
        
          let quiz:any= quizes[this.questionnumber];
          let count=0;
          if(this.data.data.count <quizes.length){
                count=this.data.data.count;
          }else{
                count=quizes.length;
                this.data.data.count =count;
          }

          if(count==1 ){
                    quiz.data.next=true;
                    quiz.data.back=true;
          }else{
                    if((count-1)==this.questionnumber){
                      quiz.data.next=true;
                    }else{
                      quiz.data.next=false;
                    }
                    if(0==this.questionnumber){
                      quiz.data.back=true;
                    }else{
                      quiz.data.back=false;
                    }
                  
          }
         
          quiz.data.review =true;
          this.Qid=quiz._id;
          if (quiz.qtype == "mcq"){
            this.currentModule = this.loadComponent(new ContentItem(McqComponent, quiz.data));
          } else if (quiz.qtype == "dnd"){
            this.currentModule = this.loadComponent(new ContentItem(DragAndDropComponent, quiz.data));
          }else if (quiz.qtype == "yesno"){
            this.currentModule = this.loadComponent(new ContentItem(YesNoComponent, quiz.data));
          }else if (quiz.qtype == "shortanswer"){ 
            this.currentModule = this.loadComponent(new ContentItem(ShortAnswerComponent, quiz.data));
          }
          this.learningPointsService.addPoints(LearningPointsService.EVENT_ADAPTIVE_QUESTION_ATTEMPT);
        } else {

        }
        this.changeRef.markForCheck();
    
      }).catch(r=>console.log(r));
  }

  viewCallBack(_data){

    if (_data.result == true) {
         if(this.data.data.count-1>this.questionnumber){
          this.questionnumber++;
           this.loadInteractive()
      }
    } else if (_data.result == false) {
         if(this.data.data.count-1>this.questionnumber){
          this.questionnumber++;
           this.loadInteractive()
        }
    }else if (_data == 'next') {
         if(this.data.data.count-1>this.questionnumber){
          this.questionnumber++;
           this.loadInteractive()
        }
    }else if (_data == 'back') {
      
         if(0<this.questionnumber){
           this.questionnumber--;
           this.loadInteractive()
        }
    } else if (_data == 'end') {
        this.callBack.emit('end');
    }else {
      this.loaded = (_data && _data.loaded);
    }
    this.changeRef.markForCheck();

   }




}

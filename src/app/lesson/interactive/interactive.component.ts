import { Component, Input, Output, EventEmitter,
  OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef ,ComponentFactoryResolver} from '@angular/core';
import { Headers, Http }                from '@angular/http';
import { QuestionBankDBService }        from '../../services/questionbank.dbservice.service';
import 'rxjs/Rx';
import { ContentComponentInterface, ContentDirective, ContentItem }  from './../contents';
import { DragAndDropComponent }         from './../activities/drag-and-drop/drag-and-drop.component';
import { YesNoComponent }               from './../activities/yes-no/yes-no.component';
import { McqComponent }                 from './../activities/mcq/mcq.component';
@Component({
  selector: 'app-interactive',
  templateUrl: './interactive.component.html',
  styleUrls: ['./interactive.component.scss']
})
export class InteractiveComponent implements ContentComponentInterface, OnDestroy {
  @Input() data: any;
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

  constructor(public http: Http,private questionBankService: QuestionBankDBService, private _componentFactoryResolver: ComponentFactoryResolver,) { }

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
  }

  loadInteractive(){
   
      console.log('Found Interactive');
      this.questionBankService.find(this.data.c_chapter, this.data.c_unit, this.data.c_lesson, this.data.currentSlide+1).then((res: any) => {
        console.log(res);
        const quizes = res.docs;

        if (quizes.length > 0){

        //pick a random one
        let quiz:any= quizes[ Math.floor(quizes.length * Math.random()) ];

        if (this.data.data.intype == "mcq"){
          this.currentModule = this.loadComponent(new ContentItem(McqComponent, quiz)); 
        } else if (this.data.data.intype == "dnd"){
          this.currentModule = this.loadComponent(new ContentItem(DragAndDropComponent, quiz.data));
        }else if (this.data.data.intype == "yesno"){
          this.currentModule = this.loadComponent(new ContentItem(YesNoComponent, quiz.data));
        }

        } else {
        
        }
      });

  

  }

   viewCallBack(_data){
  //   if (_data == 'next'){
  //     this.nextSlide();
  //   } else if (_data == 'end'){
  //     if (_data == 'end' && this.currentSlide == this.lesson.content.length - 1){
  //       const dialogRef = this.dialog.open(EndComponentDialog, {
  //         // height: '70%',
  //         // width: '80%',
  //       });
  //       dialogRef.componentInstance.chapter = this.c_chapter;
  //       dialogRef.componentInstance.unit = this.c_unit;
  //       dialogRef.componentInstance.lesson = this.c_lesson;
  //       dialogRef.afterClosed().subscribe(val => {
  //         if (val) {
  //           this.router.navigate([val]);
  //         }
  //       });
  //     } else {
  //       this.nextSlide();
  //     }
  //   } else if (_data.adaptive && _data.result == true) {
  //     this.inAdaptiveSession = false;
  //    // this.nextSlide();
     
  //     const dialogRef = this.dialog.open(ActivityEndComponent);
  //     dialogRef.componentInstance.text ="ඔව් ඔබ නිවැරදියි, එහෙමනම් පාඩමේ ඉදිරියට යමු";
  //      dialogRef.afterClosed().subscribe(val => {
  //           if (val) {
  //               this.nextSlide();
  //           }else{
  //               this.gotoSlide(this.currentSlide);
  //           }
  //       });
  //   } else if (_data.adaptive && _data.result == false) {
  //     this.inAdaptiveSession = false;
  //     const dialogRef = this.dialog.open(ActivityEndComponent);
  //     dialogRef.componentInstance.text ="කණගාටුයි  ඔබේ පිළිතුර වැරදියි, නැවතත් පෙර කොටසට අවධානය යොමු කරන්න";
  //    // this.gotoSlide(this.currentSlide);
  //    dialogRef.afterClosed().subscribe(val => {
  //       if (val) {
  //           this.nextSlide();
  //       }else{
  //           this.gotoSlide(this.currentSlide);
  //       } 
  //     });




  //   } else {
  //     this.loaded = (_data && _data.loaded);
  //   }
   }
  
}

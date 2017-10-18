import { Component, OnInit, Input, Output, EventEmitter, ViewContainerRef, ElementRef } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChapterListService, Unit, Lesson,
  TextbookDBService, ShortnoteDBService } from '../../services/coursedb.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { TdExpansionPanelComponent, TdExpansionPanelGroupComponent }    from '@covalent/core';

//import bodymovin    from 'bodymovin';

@Component({
  selector: 'app-unit',
  templateUrl: './unit.component.html',
  styleUrls: ['./unit.component.scss']
})
export class LessoninfoComponent implements OnInit {
  @Input() data: Unit;
  @Input() selectedLessonId: any;
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  private index: Number = 0;
  private userDB: UserdbService;
  private chapter_id:number;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private elementRef: ElementRef,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService) {
      UserdbService.getInstance().then((inst:UserdbService)=>{
        this.userDB = inst;
      });
    /*this.pageService.route.subscribe(() => {
      setTimeout(() => {
        this.addAnimation('img-test', 'assets/icons/test.json');
        this.addAnimation('img-section', 'assets/icons/lesson-section.json');
        this.addAnimation('img-shortnotes', 'assets/icons/shortnotes.json');
        this.addAnimation('img-textbook', 'assets/icons/textbook.json');
        this.addAnimation('img-activity', 'assets/icons/activits.json');
      });
    });*/
  }
  
  subscriptions = [];

  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
      this.chapter_id = value.chapter;

      this.data = ChapterListService.getUnitById(value.chapter, value.id);
          this.userDB.get(`settings`)
          .then((r:any)=>{
            if (r[`selectedLesson_${value.chapter}_${value.id}`] != undefined)
              this.selectedLessonId = r[`selectedLesson_${value.chapter}_${value.id}`]
            else 
              this.selectedLessonId = this.data.lessons[0]
          }).catch(e=>
            this.selectedLessonId = this.data.lessons[0]
          );
            this.createBreadCrumb();

    }));
  }

  ngOnDestroy(){
    if (this.chapter_id == undefined || 
        this.data.id == undefined || 
        this.selectedLessonId == undefined ) return false;
    this.userDB.get(`settings`)
    .then((r:any)=>{
      r[`selectedLesson_${this.chapter_id}_${this.data.id}`] = this.selectedLessonId;
      this.userDB.put(`settings`, r)    
    }).catch(()=>{
      let r={};
      r[`selectedLesson_${this.chapter_id}_${this.data.id}`] = this.selectedLessonId;
      this.userDB.put(`settings`, r)
    });

    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
    console.log('ngOnDestroy');
  }

  ngAfterViewInit(){
    console.log('ngAfterViewInit');
  }

  ngOnChanges(){
    console.log('ngOnChanges');
  }

  ngAfterContentInit(){
    console.log('ngAfterContentInit');


  }

  addAnimation(container, path){
    const info: any = document.getElementsByClassName('home-lessoninfo')[0];
    const items: any = Array.from(<HTMLCollection>info.getElementsByClassName(container));
    items.forEach(element => {
      /* bodymovin.loadAnimation({
        container: element, // the dom element that will contain the animation
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: path // the path to the animation json
      }); */
    });

  }

  createBreadCrumb(){
    const bc = [];
    let c = ChapterListService.getChapterById(this.chapter_id);
    bc.push ( {name: c.name, url: `/chapter/${c.id}`} );
    bc.push ({name: this.data.name, url: `/unit/${c.id}/${this.data.id}`});
    this.pageService.updatePageBreadCrumb(bc);
  }

  startLesson(id: any){
    this.router.navigate(['lesson', this.chapter_id, this.data.id, id ]);
    //this.callBack.emit(["lesson",this.chapter_id, this.data.id, id]);
  }

  startActivities(id: any){
    this.router.navigate(['activities', this.chapter_id, this.data.id, id ]);
    //this.callBack.emit(["lesson",this.chapter_id, this.data.id, id]);
  }

  startExam(id: any){
    //this.callBack.emit(["exam",this.chapter_id, this.data.id, id]);
    this.router.navigate(['quiz', this.chapter_id, this.data.id, id ]);
  }

  startTextBook(id: any){
    //this.callBack.emit(["textbook",this.chapter_id, this.data.id, id]);
    this.router.navigate(['textbook', this.chapter_id, this.data.id, id ]);

  }

  startShortNote(id: any){
    //this.callBack.emit(["textbook",this.chapter_id, this.data.id, id]);
    this.router.navigate(['shortnote', this.chapter_id, this.data.id, id ]);

  }

  expandedEvent(e){
    console.log(e);
    this.selectedLessonId = e;
  }
}

import { Component, OnInit, Input, Output, EventEmitter, ViewContainerRef, ElementRef } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { ChaptersDBService, UnitsDBService, LessonsDBService, 
  TextbookDBService, ShortnoteDBService, Unit, Lesson } from '../../services/coursedb.service';
import { PageService } from '../../services/page.service';
import { UserdbService } from '../../services/userdb.service';
import { TdExpansionPanelComponent, TdExpansionPanelGroupComponent }    from '@covalent/core';

import bodymovin    from 'bodymovin';

@Component({
  selector: 'app-unit',
  templateUrl: './unit.component.html',
  styleUrls: ['./unit.component.scss']
})
export class LessoninfoComponent implements OnInit {
  @Input() data: any = {lessons: [], id: 0};
  @Input() selectedLessonId: any;
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  private index: Number = 0;
  private userDB: UserdbService;

  constructor(
    private chaptersDBService: ChaptersDBService,
    private unitsDBService: UnitsDBService,
    private lessonsDBService: LessonsDBService,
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
        this.unitsDBService.getUnitById(value.chapter, value.id).then((data:Unit) => {
          this.data = data;
          this.userDB.get(`settings.unit_selectedLessonId_${value.chapter}_${value.id}`)
          .then((r:any)=>
            this.selectedLessonId = r.value)
          .catch(e=>
            this.selectedLessonId = data.lessons[0]);
          this.data.chapterid = value.chapter;
          this.createBreadCrumb();
          this.lessonsDBService.getLessons(value.chapter, value.id).then((data:Array<Lesson>) => {
            this.data.lessons = data;
            /* this.data.lessons.forEach((element:Lesson) => {
              element.marks = 0;
              let key:string = 'lesson_exam_'+value.chapter+"_"+value.id+"_"+element.id;
              this.userDB.get(key).then((res:any)=>{
                element.marks = Math.ceil(res.marks*100/res.max_mark);
                element.knowladge = res.knowladge;                
              }).catch(()=>{
                element.marks = 0;
              });
            }); */
          });
        });
    }));
  }

  ngOnDestroy(){
    if (!this.data.chapterid || !this.data.id || !this.selectedLessonId) return
    this.userDB.put(`settings.unit_selectedLessonId_${this.data.chapterid}_${this.data.id}`, {value:this.selectedLessonId})    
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
      bodymovin.loadAnimation({
        container: element, // the dom element that will contain the animation
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: path // the path to the animation json
      });
    });

  }

  createBreadCrumb(){
    const bc = [];
    this.chaptersDBService.getChapterById(this.data.chapterid).then((c: any) => {
      bc.push ( {name: c.name, url: `/chapter/${c.id}`} );
      bc.push ({name: this.data.name, url: `/unit/${c.id}/${this.data.id}`});
      this.pageService.updatePageBreadCrumb(bc);
    });
  }

  startLesson(id: any){
    this.router.navigate(['lesson', this.data.chapterid, this.data.id, id ]);
    //this.callBack.emit(["lesson",this.data.chapterid, this.data.id, id]);
  }

  startActivities(id: any){
    this.router.navigate(['activities', this.data.chapterid, this.data.id, id ]);
    //this.callBack.emit(["lesson",this.data.chapterid, this.data.id, id]);
  }

  startExam(id: any){
    //this.callBack.emit(["exam",this.data.chapterid, this.data.id, id]);
    this.router.navigate(['quiz', this.data.chapterid, this.data.id, id ]);
  }

  startTextBook(id: any){
    //this.callBack.emit(["textbook",this.data.chapterid, this.data.id, id]);
    this.router.navigate(['textbook', this.data.chapterid, this.data.id, id ]);

  }

  startShortNote(id: any){
    //this.callBack.emit(["textbook",this.data.chapterid, this.data.id, id]);
    this.router.navigate(['shortnote', this.data.chapterid, this.data.id, id ]);

  }

  expandedEvent(e){
    console.log(e);
    this.selectedLessonId = e;
  }
}

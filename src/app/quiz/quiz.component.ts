import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { ChaptersDBService, LessonsDBService } from '../services/coursedb.service';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';

import { QuizHeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { QuizViewComponent } from './view/view.component';
import { QuizResultComponent } from './result/result.component';

import { MCQService } from './mcq/services/mcq.service';
import { ChapterQuestionBankService, Question } from '../services/chapter-question-bank.service';

import { EndComponent } from '../lesson/dialogs/end/end.component';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss']
})
export class QuizComponent implements OnInit {
  @Input() data: any = {};
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @Input() loaded = false;

  dataFound = false;

  lesson:any;

  settings:any;
  question_bank_pool:Question[] = [];     // Pool for randomly pick a question. Pop out will happen using this pool.
  userQuestion:Question[] = [];           // Questions that gives to user
  question_maxitems_count = 10;
  
  current_id = 1;
  question:Question;
  canGoPrevious = false;
  canGoNext = false;

  showResult = false;
  questionAttempts = 0;
  pattern: Array<number>= [];
  answerPattern: Array<Array<number>> = [[]];

  @Input() quizcount:any = 0;

  status:string = "Loading ..."

  quizExceptions:Array<any> = [];
  servedQuestionCount:number;

  @ViewChild('header') header: QuizHeaderComponent;
  @ViewChild('footer') footer: FooterComponent;
  @ViewChild('view') view: QuizViewComponent;

  userKey="lesson_exam_";

  resultsData:any={};

  constructor(
    private sanitizer: DomSanitizer, 
    private mcqService: MCQService, 
    private userdbService: UserdbService, 
    private chaptersDBService: ChaptersDBService,
    private lessonsDBService: LessonsDBService,
    private route: ActivatedRoute,
    private pageService: PageService,
    private router: Router) { 
  }

  ngOnInit() {
    this.pageService.updatePageTitle('Quiz');

    this.route.params.subscribe((value: Params) => {
      let subPath:string = value.chapter;

      this.data.chapterid = value.chapter;
      
      this.data.unitid = value.unit;
      if (value.unit) subPath +=  '/' + value.unit;

      this.data.lessonid = value.id;
      if (value.id) subPath +=  '/' + value.id;
      
      this.data.path = 'assets/data/' + subPath + '/';
      this.startQuiz();
    });
  }

  ngAfterViewInit(){
    this.updateResultView();
  }

  ngAfterViewChecked(){
    if (!this.showResult) return;
    let endComp = document.getElementById('end-comp');
    let w1 = document.getElementById('results').offsetWidth;
    let w2 = endComp.offsetWidth;
    endComp.style.zoom = String(w1/w2);
  }

  startQuiz(){
    //loading default
    this.settings = {time:10, maxgrade:100, passgrade:80};
    this.userQuestion = [];
    this.question_bank_pool = [];
    this.current_id = 1;
    this.quizcount = 0;
    this.question = undefined;
    this.canGoPrevious = false;
    this.canGoNext = false;
    this.showResult = false;
    this.questionAttempts++;
    this.pattern = [];
    this.servedQuestionCount = 0;
    
    let subPath:string = this.data.chapterid;
    if (this.data.unitid) {
      // Lesson evaluation
      this.userKey = "lesson_exam_";
      
      subPath += "_"+this.data.unitid
      if (this.data.lessonid) {
        subPath += "_"+this.data.lessonid
        //Loading question bank
        this.lessonsDBService.getLessonById(this.data.chapterid, this.data.unitid, this.data.lessonid)
        .then((lesson:any) => {
          this.data.lesson = lesson;
          if (lesson.exam){
            if (lesson.exam.max) this.question_maxitems_count = lesson.exam.max;
            if (lesson.exam.time) this.settings.time = this.parseTime(lesson.exam.time);
          }
          this.loadQuestionBank(this.data.chapterid, this.data.unitid, this.data.lessonid).then(val =>{
            this.dataFound = val;
            this.status = '';
          });
          this.loaded = true;
        });
      }

      this.userdbService.get(this.userKey+subPath).then((res:any)=>{
        if (res){
          this.settings = res.settings;
          this.questionAttempts = res.tries+1;
        }
      });
    } else if (this.data.chapterid) {
      // Chapter evaluation
      this.loadQuestionBank(this.data.chapterid, null, null).then(val =>{
        this.dataFound = val;
        this.loaded = true;
        this.status = '';
      });
      this.userKey = "chapter_exam_";
      this.userdbService.get(this.userKey+subPath).then((res:any)=>{
        if (res){
          this.settings = res.settings;
          this.questionAttempts = res.tries+1;
        }
      });
    } else {
      this.status = 'No quiz available.';
    }
  }

  loadQuestionBank(chapter:number, unit:number, lesson:number){
    return new Promise<boolean>((resolve, reject)=>{
      let CQBService = new ChapterQuestionBankService("stb_science_chap"+chapter+"_qb")
      if (unit)
        CQBService.getQuestions(unit, lesson)
        .then(result =>
          this.renderQuestions(result).then(r=>resolve(r)).catch(r=>reject(r))
        );
      else
        this.chaptersDBService.getChapterById(chapter)
        .then((data:any)=>{
          let filter;
          if (data.exam) {
            if (data.exam.catalog) filter = data.exam.catalog;
            if (data.exam.time) this.settings.time = this.parseTime(data.exam.time);
          }
          CQBService.getAllQuestions(filter)
          .then(result =>
            this.renderQuestions(result).then(r=>resolve(r)).catch(r=>reject(r))
          );
        });
    });
  }

  renderQuestions(result){
    return new Promise<boolean>((resolve, reject)=>{
      let json_q = [];
      let question_bank;
      json_q = <Array<any>>result;
      this.header.timer = {timerAvailable: false, timerLength: 0};
      if (json_q.length > 0){
        question_bank = <Question[]>json_q;
        if (this.settings && this.settings.time){
          this.header.timer = {timerAvailable: true, timerLength: this.settings.time * 60};
        }
        this.quizcount = question_bank.length;
        //this.update();
        this.header.startTimer();
      } else {
        question_bank = [];
        this.status = 'No quiz available.';
      }

      this.question_bank_pool = question_bank;
      
      const length = Math.min(10, this.quizcount);
      if (length > 0) {
        this.getQuestion();
        resolve(true);
      } else {
        reject(false);
      }
    });
  }

  // function to get a new question
  pickARandomQuestion():Question{
    let r = Math.floor(Math.random() * this.question_bank_pool.length);
    let q:Question = <Question>this.question_bank_pool.splice(r,1)[0];
    this.servedQuestionCount++;
    return q;
  }

  getQuestion(){
    if (this.question_bank_pool.length == 0 || this.question_maxitems_count == this.servedQuestionCount){
      //Goto report
      this.processResult();
    }

    this.question = this.pickARandomQuestion();
    this.question.id = this.userQuestion.length + 1;
    this.userQuestion.push(this.question);
    if (this.question.userAnswer == undefined) this.question.userAnswer = [];
    
    if (this.question.multiple){
      this.question.type = 'checkbox';
    } else {
      this.question.type = 'radio';
    }
     
    this.view.question = this.question;
    this.view.ngOnInit();
    //this.update();
  
  }
  //navigate to next question
  doNextQuestion(){
    /* if (!this.showResult && this.current_id < this.quizcount){
      this.getQuestion(this.current_id + 1);
    } */
  }
  //navigate to previous question
  doPrevQuestion(){
    /* if (!this.showResult && this.current_id > 1){
      this.getQuestion(this.current_id - 1);
    } */
  }

  headerCallBack(data){
    //this.getQuestion(data);
  }

  footerCallBack(data){
    //this.getQuestion(data);
  }

  viewCallBack(data){
    if (data == 'submit'){
      this.submitAnswer();
    } else if (data == 'prev'){
      this.doPrevQuestion();
    } else if (data == 'next'){
      this.doNextQuestion();
    } else if (typeof data == 'number'){
      this.getQuestion();
    }
  }

  grade(a, c, m){
    return Math.round(a * m / c);
  }
  gradePercentage(a, m){
    return Math.round(a * 100 / m).toString() + '%';
  }
  resultCallBack(data){
    this.showResult = false;
    if (data == 'retry'){
      this.startQuiz();
    } else {
      this.data.chapterid;
      this.data.unitid;
      this.router.navigate(['unit', this.data.chapterid, this.data.id ]);
    }
  }

  // Updating the pageination
  /* update(){
    let h = (this._t_maxitems/2);
    let step = ((Math.floor((this._t_current-1)/h))*h);
    step = Math.max(Math.min(step,this.quizcount-this._t_maxitems), 0);
    
    let c = Math.min(this.quizcount-step, this._t_maxitems);
    c = Math.min(c, this.quizcount);
    this.quizcountArray = Array(<number>c).fill(0).map((x,i)=>i+step+1); 
  }*/

  submitAnswer(){
    let correct = true;
    let u = this.question.userAnswer;
    let a = this.question.correct;

    this.answerPattern[this.question.id] = this.question.pattern;

    /* if (this.question.multiple)
    this.question.isCorrect = a.indexOf(u) > -1; */
    let found = 0;
    for (let i = 0; i < u.length; i++){
      for (let j = 0; j < a.length; j++){
        if (u[i] == a[j]){
          found++;
          break;
        }
      }
    }
    if (found != a.length) correct = false;
    this.question.isCorrect = correct;
    /* if (this.current_id == this.quizcount)
      this.processResult();
    else
      this.doNextQuestion(); */

    this.getQuestion();
  }

  processResult(){
    this.header.stopTimer();

    let corrects = 0;
    this.userQuestion.forEach((e:Question) => {
      if (e.isCorrect) corrects++;
    });

    const c_grade = this.grade(corrects, this.quizcount, this.settings.maxgrade);
    const isPassed = c_grade >= this.settings.passgrade;

    this.resultsData = {
      marks       : c_grade,
      max_mark    : this.settings.maxgrade,
      corrects    : corrects,
      wrongs      : this.quizcount - corrects,
      outof       : corrects + '/' + this.quizcount,
      percentage  : this.gradePercentage(corrects, this.quizcount),
      tries       : this.questionAttempts,
      isPassed    : isPassed,
      pattern     : this.pattern,
      answerPattern : this.answerPattern,
      settings    : this.settings,
      feedback    : isPassed ? 'සුබ පැතුම්. මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම ඉහල මට්ටමක පවතී.' :
                                'මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම සාමාන්‍ය මට්ටමක පවතී.' 
    };
    /* this.resultsPage.data = this.resultsData;
    this.resultsPage.lesson = this.lesson;
    this.resultsPage.unitid   = this.data.unitid;
    this.resultsPage.lessonid = this.data.lessonid; */

    let subPath:string = this.data.chapterid;
    if (this.data.unitid) subPath += "_"+this.data.unitid
    if (this.data.lessonid) subPath += "_"+this.data.lessonid

    let key:string = this.userKey+subPath;
    this.userdbService.put(key, this.resultsData);
    //this.resultsPage.update();

    this.showResult = true;
    this.updateResultView();
  }

  @ViewChild('slideEnd') slideEnd:EndComponent;
  updateResultView(){
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('results');
    let parentElementHeight = bg.parentElement.parentElement.clientHeight;
    let parentElementWidth = bg.parentElement.parentElement.clientWidth;
    this.slideEnd.heading = undefined;
    this.slideEnd.updateButtons((this.data.marks*100/this.data.max_mark) > 69 ? 'shortnote' : 'lesson');
    this.slideEnd.slideScale(parentElementHeight-100, parentElementWidth);
  }

  parseTime(timestamp:any){
    if (typeof timestamp == "number"){
      return timestamp;
    } else if (typeof timestamp == "string"){
      let finalTime:number = 0;
      let tsplits:Array<any> = timestamp.split(":");
      for(let i=0; i < tsplits.length; i++){
        let t = tsplits[0];
        if (t.substr(-1) == "s"){
          finalTime += Number(t.substr(0, t.length-1));
        } else if (t.substr(-1) == "m"){
          finalTime += Number(t.substr(0, t.length-1)) * 60;
        } else if (t.substr(-1) == "h"){
          finalTime += Number(t.substr(0, t.length-1)) * 3600;
        } 
      }
      return finalTime;
    }
  }
}

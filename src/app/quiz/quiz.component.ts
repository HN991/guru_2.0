import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Chapter, Unit, Lesson, ChaptersDBService, UnitsDBService, LessonsDBService } from '../services/coursedb.service';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { AdaptiveLearningService } from '../services/adaptive-learning.service';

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

  chapterid :number;
  unitid    :number;
  lessonid  :number;
  lesson    :Lesson;

  dataFound = false;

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
  answerPattern: Array<Array<number>> = [[]];

  @Input() quizcount:any = 0;

  status:string = "Loading ..."

  quizExceptions:Array<any> = [];
  servedQuestionCount:number;AdaptiveLearningService

  @ViewChild('header') header: QuizHeaderComponent;
  @ViewChild('footer') footer: FooterComponent;
  @ViewChild('view') view: QuizViewComponent;
  @ViewChild('slideEnd') slideEnd:EndComponent;
  
  userKey="lesson_exam_";

  resultsData:any={};

  /* Adaptive learning values */
  strake:number = 0; // Number of continuous correct responses
  timeSpentOnQuiz:number = 0;
  C:number = 0;
  H:number = 0;

  constructor(
    private sanitizer: DomSanitizer, 
    private mcqService: MCQService, 
    private userdbService: UserdbService, 
    private chaptersDBService: ChaptersDBService,
    private unitsDBService: UnitsDBService,
    private lessonsDBService: LessonsDBService,
    private adaptiveLearningService: AdaptiveLearningService, 
    private route: ActivatedRoute,
    private pageService: PageService,
    private router: Router) { 
  }

  ngOnInit() {
    this.pageService.updatePageTitle('Quiz');
  }

  ngAfterViewInit(){
    setTimeout(()=>{
      this.route.params.subscribe((value: Params) => {
        let subPath:string = value.chapter;

        this.chapterid = this.chapterid = value.chapter;
        
        this.unitid = this.unitid = value.unit;
        if (value.unit) subPath +=  '/' + value.unit;

        this.lessonid = this.lessonid = value.id;
        if (value.id) subPath +=  '/' + value.id;
        
        this.data.path = 'assets/data/' + subPath + '/';
        this.startQuiz();
      });
    });

    this.updateResultView();
  }

  ngAfterViewChecked(){
    if (!this.showResult) return;
    let endComp = document.getElementById('end-comp');
    let w1 = document.getElementById('results').offsetWidth;
    let w2 = endComp.offsetWidth;
    endComp.style.zoom = String(w1/w2);
  }

  private getComplexity(){
    return new Promise((resolve, reject) => {
      let U = 0;
      let L = 0;
      this.chaptersDBService.getChapterById(this.chapterid).then((r:Chapter)=>{
        U = r.units.length;                   // get units count for the specific chapter
        r.units.forEach((element:any) => {
            L += element.lessons.length;      // get lessons count for the specific chapter
        });
        resolve(L + Math.pow(U, 2));                     // calculate and return complexity value based on (C = L + U^2)
      });
    });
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
    this.servedQuestionCount = 0;
    
    let subPath:string = this.chapterid.toString();

    // get complexity for this quiz
    this.getComplexity().then((r:number)=>{
      this.C = r;
    });

    if (this.unitid) {
      // db key for Lesson evaluation
      this.userKey = "lesson_exam_";
      
      subPath += "_"+this.unitid
      if (this.lessonid) {
        subPath += "_"+this.lessonid
        // Loading question bank
        this.lessonsDBService.getLessonById(this.chapterid, this.unitid, this.lessonid)
        .then((lesson:any) => {
          this.data.lesson = lesson;
          if (lesson.exam){
            if (lesson.exam.max) this.question_maxitems_count = lesson.exam.max;
            if (lesson.exam.time) this.settings.time = this.parseTime(lesson.exam.time);
          }
          this.loadQuestionBank(this.chapterid, this.unitid, this.lessonid).then(val =>{
            this.dataFound = val;
            this.status = '';
          });
          this.loaded = true;
        });
      }

      this.userdbService.get(this.userKey+subPath).then((res:any)=>{
        if (res){
          this.settings = res.settings;
          if (res.tries) this.questionAttempts = res.tries+1;
          if (res.strake) this.strake = res.strake;
        }
      });
    } else if (this.chapterid) {
      // db key for Chapter evaluation
      this.loadQuestionBank(this.chapterid, null, null).then(val =>{
        this.dataFound = val;
        this.loaded = true;
        this.status = '';
      });
      this.userKey = "chapter_exam_";
      this.userdbService.get(this.userKey+subPath).then((res:any)=>{
        if (res){
          this.settings = res.settings;
          if (res.tries) this.questionAttempts = res.tries+1;
          if (res.strake) this.strake = res.strake;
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
        .then(result =>{
            this.renderQuestions(result).then(r=>resolve(r)).catch(r=>reject(r));
        });
      else
        this.chaptersDBService.getChapterById(chapter)
        .then((data:any)=>{
          let filter;
          if (data.exam) {
            if (data.exam.catalog) filter = data.exam.catalog;
            if (data.exam.time) this.settings.time = this.parseTime(data.exam.time);
          }
          CQBService.getAllQuestions(filter)
          .then(result => {
            this.renderQuestions(result).then(r=>resolve(r)).catch(r=>reject(r))
          });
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

    let quest = this.pickARandomQuestion();
    quest.id = this.userQuestion.length + 1;
    this.userQuestion.push(quest);
    if (quest.userAnswer == undefined) quest.userAnswer = [];
    
    if (quest.multiple){
      quest.type = 'checkbox';
    } else {
      quest.type = 'radio';
    }
     
    this.view.question = quest;
    this.view.ngOnInit();
    //this.update();
  
    this.timeSpentOnQuiz = Date.now();
    this.question = quest;

    let T:number = 0;
    let qid = this.chapterid + "_" + this.question._id;
    this.userdbService.get('quiz_log').then((res:any)=>{
      if (res[qid] == undefined) {
        res[qid] = [];
        T = 1;
      } else {
        let l = res[qid];
        let d = l[l.length-1].date;
        T = this.dateDiffInDays(new Date(d), new Date()) + 1;
      }
      this.updateAdaptiveValues(this.question, qid, T, res);
    }).catch(r=>{
      let res = {};
      res[qid] = [];
      T = 1;
      this.updateAdaptiveValues(this.question, qid, T, res);
    });

  }

  private updateAdaptiveValues(quest:Question, qid:any, T:any, resourse:any){
    // Calculate adaptive weight for a question - Weighted Moving average
    let timespent = Math.floor((Date.now() - this.timeSpentOnQuiz)/1000);
    quest.adaptive_weight = AdaptiveLearningService.calculateWeight(T, this.C);
    quest.adaptive_days = T;
    quest.timespent = timespent;
    resourse[qid].push({
      date: Date.now(),
      attempt:this.questionAttempts,
      weight: quest.adaptive_weight,
      timespent: timespent
    });
    this.userdbService.put('quiz_log', resourse);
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


  // Updating the pageination
  /* update(){
    let h = (this._t_maxitems/2);
    let step = ((Math.floor((this._t_current-1)/h))*h);
    step = Math.max(Math.min(step,this.quizcount-this._t_maxitems), 0);
    
    let c = Math.min(this.quizcount-step, this._t_maxitems);
    c = Math.min(c, this.quizcount);
    this.quizcountArray = Array(<number>c).fill(0).map((x,i)=>i+step+1); 
  }*/

  private submitAnswer(){
    let correct = true;
    let u = this.question.userAnswer;
    let a = this.question.correct;

    this.answerPattern[this.question._id] = this.question.pattern;

    /* if (this.question.multiple)
    this.question.isCorrect = a.indexOf(u) > -1; */
    
    // Mark mcq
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

    if (correct) this.strake++; else this.strake = 0;

    // Get next question
    this.getQuestion();
  }

  
  private processResult(){
    this.header.stopTimer();

    let X1 = 0, X2 = 0, X3 = 0, X4 = 0, X5 = 0;
    let Z = 0;
    
    let W1 = AdaptiveLearningService.adaptive_w1;
    let W2 = AdaptiveLearningService.adaptive_w2;
    let W3 = AdaptiveLearningService.adaptive_w3;
    let W4 = AdaptiveLearningService.adaptive_w4;
    let W5 = AdaptiveLearningService.adaptive_w5;

    let X2Data = [];
    
    let corrects = 0;
    
    let questionList:Array<any> = [];
    
    this.userQuestion.forEach((e:Question) => {
      questionList.push(e._id);
      // days, complexity, isCorrect
      X2Data.push([ e.adaptive_days, this.C, e.isCorrect ? 1 : 0]);
      if (e.isCorrect) corrects++;
    });

    const c_grade = this.grade(corrects, this.quizcount, this.settings.maxgrade);
    const isPassed = c_grade >= this.settings.passgrade;

    this.resultsData = {
      marks         : c_grade,
      max_mark      : this.settings.maxgrade,
      corrects      : corrects,
      wrongs        : this.quizcount - corrects,
      outof         : corrects + '/' + this.quizcount,
      percentage    : this.percentage(corrects, this.quizcount),
      tries         : this.questionAttempts,
      isPassed      : isPassed,
      questions     : questionList,
      strake        : this.strake,
      settings      : this.settings,
      answerPattern : this.answerPattern,
      feedback      : isPassed ? 'සුබ පැතුම්. මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම ඉහල මට්ටමක පවතී.' :
                                'මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම සාමාන්‍ය මට්ටමක පවතී.' 
    };

    let subPath:string = this.chapterid.toString();
    if (this.unitid) subPath += "_"+this.unitid
    if (this.lessonid) subPath += "_"+this.lessonid

    let key:string = this.userKey+subPath;
    this.userdbService.put(key, this.resultsData);
    /* this.resultsPage.update(); */
    
    // Calculating adaptive weight --------------
    X1 = this.strake;
    X2 = AdaptiveLearningService.calculateX2(X2Data);
    X3 = this.userQuestion.length;
    X4 = corrects;
    X5 = this.percentage(corrects, this.quizcount);

    Z = (W1*X1 + W2*X2 + W3*X3 + W4*X4 + W5*X5) / (W1+W2+W3+W4+W5);

    let Knowladge = 1/ (1 - Math.pow(Math.E, -Z) ) * 100;
    
    // ------------------------------------------

    this.showResult = true;
    this.updateResultView();
  }


  private updateResultView(){
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('results');
    let parentElementHeight = bg.parentElement.parentElement.clientHeight;
    let parentElementWidth = bg.parentElement.parentElement.clientWidth;
    this.slideEnd.chapter = this.chapterid;
    this.slideEnd.unit = this.unitid;
    this.slideEnd.lesson = this.lesson;
    this.slideEnd.heading = undefined;
    this.slideEnd.updateButtons((this.data.marks*100/this.data.max_mark) > 69 ? 'shortnote' : 'lesson');
    this.slideEnd.slideScale(parentElementHeight-100, parentElementWidth);
  }

  private resultCallBack(data){
    this.showResult = false;
    if (data == 'retry'){
      this.startQuiz();
    } else {
      this.chapterid;
      this.unitid;
      this.router.navigate(['unit', this.chapterid, this.data.id ]);
    }
  }


  // support functions
  private grade(a, c, m){
    return Math.round(a * m / c);
  }
  private percentage(val, max){
    return Math.round(val * 100 / max);
  }
  private parseTime(timestamp:any){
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
  private dateDiffInDays(a, b) {
    let _MS_PER_DAY = 1000 * 60 * 60 * 24;
    let utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    let utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.floor((utc2 - utc1) / _MS_PER_DAY);
  }

}

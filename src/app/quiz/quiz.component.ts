import { Component, OnInit, OnDestroy, Input, Output, EventEmitter, ViewChild,
ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot,
   Params, NavigationStart } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { ChapterListService } from '../services/coursedb.service';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { AlertService } from '../services/alert/alert.service';
import { IconService } from '../services/icon.service';
import { AdaptiveLearningService } from '../services/adaptive-learning.service';
import { MessageService } from '../services/message.service';
import { QuizHeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { QuizViewComponent } from './view/view.component';
import { QuizResultComponent } from './result/result.component';
import { ReviewComponent } from './review/review.component';

import { MCQService } from './mcq/services/mcq.service';
import { ChapterQuestionBankService, Question } from '../services/chapter-question-bank.service';

import { EndComponent } from '../lesson/dialogs/end/end.component';
import { LearningPointsService } from '../services/learning-points.service';
import { Unit } from '../models/unit.model';
import { Lesson } from '../models/lesson.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuizComponent implements OnInit, OnDestroy {
  
  @Input() data: any = {};
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  @Input() loaded = false;
  private subscriptions = [];
  private forceQuit:boolean = false;
  
  chapterid :number;
  unitid    :number;
  lessonid  :number;
  lesson    :Lesson;

  dataFound = false;

  settings:any;
  question_bank_pool:Question[] = [];     // Pool for randomly pick a question. Pop out will happen using this pool.
  userQuestion:Question[] = [];           // Questions that gives to user
  questionServedUnits:Object = {};    // Served units
  question_maxitems_count = 10;
  servedQuestionCount:number;

  current_id = 1;
  question:Question;
  canGoPrevious = false;
  canGoNext = false;

  showResult = false;
  questionAttempts = 0;
  answerPattern: Array<Array<number>> = [[]];

  @Input() quizcount:any = 0;

  status:string = this.messageService.get('loading');

  quizExceptions:Array<any> = [];
  AdaptiveLearningService

  @ViewChild('header') header: QuizHeaderComponent;
  @ViewChild('footer') footer: FooterComponent;
  @ViewChild('view') view: QuizViewComponent;
  @ViewChild('slideEnd') slideEnd:EndComponent;
  @ViewChild('quizreview') quizreview:ReviewComponent;
  
  userKey="lesson_exam_";

  resultsData:any={};
  reviewMode:boolean = false;

  unitFeedBack:Array<any> = [];  

  /* Adaptive learning values */
  //strake:number = 0; // Number of continuous correct responses
  timeSpentOnQuiz:number = 0;
  C:number = 0;
  H:number = 0;

  constructor(
      private changeRef: ChangeDetectorRef, 
      private sanitizer: DomSanitizer, 
      private iconService: IconService,
      private mcqService: MCQService,
      private adaptiveLearningService: AdaptiveLearningService, 
      private route: ActivatedRoute,
      private pageService: PageService,
      private router: Router,
      private userDB: UserdbService,
      private learningPointsService: LearningPointsService,
      private messageService: MessageService) 
    {
  }
  
  ngOnInit() {
    this.pageService.updatePageTitle(this.messageService.get('quiz_3'));
    this.changeRef.markForCheck();
  }

  ngOnDestroy(){
    this.pageService.setState('');
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  ngAfterViewInit(){
    setTimeout(()=>{
      this.route.params.subscribe((value: Params) => {
        let subPath:string = value.chapter;

        this.chapterid = this.chapterid = value.chapter;
        
        this.unitid = this.unitid = value.unit;
        if (value.unit) subPath +=  '/' + value.unit;

        if (value.id){
          this.lessonid = value.id;
          ChapterListService.getLessonById(value.chapter, value.unit, value.id).then(les=> this.lesson  = les);
          if (value.id) subPath +=  '/' + value.id;
        }
        
        this.data.path = 'assets/data/' + subPath + '/';
        this.startQuiz();
        this.updateResultView();
      });
    });
    let viewHeight:any =document.getElementById("view").clientHeight;
    let slideView:any = document.getElementById("slide-view");
    slideView.style.minHeight =viewHeight+"px";
  }

  ngAfterViewChecked(){
/*     if (!this.showResult) return;
    let endComp = document.getElementById('end-comp');
    let w1 = document.getElementById('results').offsetWidth;
    let w2 = endComp.offsetWidth;
    endComp.style.zoom = String(w1/w2); */
  }

  private getComplexity(){
    return new Promise((resolve, reject) => {
      let U = 0;
      let L = 0;
      let r = ChapterListService.getChapterById(this.chapterid).then(r=>{
        U = r.units.size;                   // get units count for the specific chapter
        r.units.forEach((element:any) => {
            L += element.lessons.size;      // get lessons count for the specific chapter
        });
        resolve(L + Math.pow(U, 2));                     // calculate and return complexity value based on (C = L + U^2)
      });
    });
  }

  startQuiz(){
    //loading default
    this.settings = {time:600, maxgrade:100, passgrade:80};
    this.userQuestion = [];
    this.question_bank_pool = [];
    this.unitFeedBack = [];
    this.current_id = 1;
    this.quizcount = 0;
    this.question = undefined;
    this.canGoPrevious = false;
    this.canGoNext = false;
    this.showResult = false;
    this.reviewMode = false;
    this.questionAttempts++;
    this.servedQuestionCount = 0;
    this.questionServedUnits = [];    
    
    let subPath:string = this.chapterid.toString();

    // get complexity for this quiz
    this.getComplexity().then((r:number)=>{
      this.C = r;
    }).catch(r=>console.log(r));

    if (this.unitid) {
      // db key for Lesson evaluation
      this.userKey = "lesson_exam_";
      
      subPath += "_"+this.unitid
      if (this.lessonid) {
        subPath += "_"+this.lessonid
        // Loading question bank
        ChapterListService.getLessonById(this.chapterid, this.unitid, this.lessonid).then(l=>{
          this.data.lesson = l;
          if (this.data.lesson.exam !== undefined && this.data.lesson.exam.length > 0){
            if (this.data.lesson.exam[0].max) this.question_maxitems_count = this.data.lesson.exam[0].max;
            if (this.data.lesson.exam[0].time) this.settings.time = this.parseTime(this.data.lesson.exam[0].time);
          }
          this.loadQuestionBank(this.chapterid, this.unitid, this.lessonid).then(val =>{
            this.dataFound = val;
            this.status = '';
          });
          this.loaded = true;
        })
      }

      this.userDB.get(this.userKey+subPath).then((res:any)=>{
        if (res){
          //this.settings = res.settings;
          if (res.tries) this.questionAttempts = res.tries+1;
          //if (res.strake) this.strake = res.strake;
        }
      }).catch(err=>{
        console.log(`No data found for ${this.userKey+subPath}`);
      });
    } else if (this.chapterid) {
      // db key for Chapter evaluation
      this.loadQuestionBank(this.chapterid, null, null).then(val =>{
        this.dataFound = val;
        this.loaded = true;
        this.status = '';
      }).catch(r=>console.log(r));
      this.userKey = "chapter_exam_";
      this.userDB.get(this.userKey+subPath).then((res:any)=>{
        if (res){
          //this.settings = res.settings;
          if (res.tries) this.questionAttempts = res.tries+1;
          //if (res.strake) this.strake = res.strake;
        }
      }).catch(r=>console.log(r));
    } else {
      this.status = MessageService.get('no_quizes');
    }
  }

  loadQuestionBank(chapter:number, unit:number, lesson:number){
    return new Promise<boolean>((resolve, reject)=>{
      let CQBService = new ChapterQuestionBankService();
      CQBService.initialize("si_science_chap"+chapter+"_qb");
      if (unit)
        CQBService.getQuestions(unit, lesson)
        .then(result =>{
            this.renderQuestions(result).then(r=>resolve(r)).catch(r=>reject(r));
        });
      else {
        ChapterListService.getChapterById(chapter).then(data=>{
        //this.iconService.buildUnitIcon(this.data.icon);
          let filter;
          if (data.exam) {
            if (data.exam.catalog) filter = data.exam.catalog;
            if (data.exam.max) this.question_maxitems_count = data.exam.max;
            if (data.exam.time) this.settings.time = this.parseTime(data.exam.time);
          }
          CQBService.getAllQuestions(filter)
          .then(result => {
            this.renderQuestions(result).then(r=>resolve(r)).catch(r=>reject(r))
          });
        });
      }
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
        this.quizcount = question_bank.length;
        if (this.settings && this.settings.time){
          this.header.timer = {timerAvailable: true, timerLength: this.settings.time};
        }
        //this.update();
        this.header.startTimer();
        this.pageService.setState('QUIZ_INPROGRESS');
      } else {
        question_bank = [];
        this.status = MessageService.get('no_quizes');
        this.pageService.setState('QUIZ_NOQUIZ');
      }

      this.question_bank_pool = question_bank;
      
      this.quizcount = Math.min(this.question_maxitems_count, this.quizcount);
      if (this.quizcount > 0) {
        this.getQuestion();
        resolve(true);
      } else {
        reject(false);
      }
      this.changeRef.markForCheck();  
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
    if (this.question_bank_pool.length == 0 || this.quizcount == this.servedQuestionCount){
      //Goto report
      this.processResult();
      return;
    }

    let quest = this.pickARandomQuestion();
    let uid = quest.unit[0].toString();
    
    quest.id = this.userQuestion.length + 1;
    this.userQuestion.push(quest);
    if (quest.userAnswer == undefined) quest.userAnswer = [];
    if (quest.multiple){
      quest.type = 'checkbox';
    } else {
      quest.type = 'radio';
    }

    // Adding into serverd units
    ChapterListService.getUnitById(this.chapterid, uid).then(un=>{;
      let s_u = this.questionServedUnits[uid];
      if (s_u == undefined) 
        s_u = {count:1, correct:0, unitname: un.name};
      else 
        s_u.count++;
      this.questionServedUnits[uid] = s_u;
    });

    let progress = AlertService.showProgress();

    let T:number = 0;
    let qid = this.chapterid + "_" + quest._id;
    this.userDB.get('quiz_log').then((res:any)=>{
      if (res[qid] == undefined) {
        res[qid] = [];
        T = 1;
      } else {
        let l = res[qid];
        let d = l[l.length-1].a;
        T = this.dateDiffInDays(new Date(d), new Date()) + 1;
      }
      quest.adaptive_days = T;
      this._setQuestion(quest);
      progress.close();
      //this.updateAdaptiveValues(quest, qid, T, res);
    }).catch(r=>{
      let res = {};
      res[qid] = [];
      T = 1;
      quest.adaptive_days = T;
      //this.updateAdaptiveValues(quest, qid, T, res);
      progress.close();
      this._setQuestion(quest);
    });

  }

  private _setQuestion(quest){
    this.view.question = quest;
    this.view.qnumber = `${this.servedQuestionCount} / ${this.quizcount}`;
    this.view.ngOnInit();
    this.question = quest;
    this.question.timestarted = (new Date()).getTime();    
    this.view.changeRef.markForCheck();
    this.changeRef.markForCheck();
  }

  /* private updateAdaptiveValues(quest:Question, qid:any, T:any, resourse:any){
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
    this.userDB.put('quiz_log', resourse);
  } */

  private updateAdaptiveValues(quest:Question){
    // Calculate adaptive weight for a question - Weighted Moving average
    let timespent = Math.floor((  (new Date()).getTime() - quest.timestarted) / 1000);
    quest.adaptive_weight = AdaptiveLearningService.calculateWeight(quest.adaptive_days, this.C);
    quest.timespent = timespent;
    let k = `${this.chapterid}_${this.unitid}`;
    this.userDB.get('quiz_log').then((resourse:any)=>{  
      resourse[k].push({
        d: Date.now(),
        r: Number(quest.isCorrect),
        /* a: this.questionAttempts,
        w: quest.adaptive_weight,
        t: timespent,
        u: quest.unit,
        l: quest.lesson, */
      });
      this.userDB.put('quiz_log', resourse);
    }).catch(e=>{
      let resourse = {};
      resourse[k] = [{
        d: Date.now(),
        r: Number(quest.isCorrect),
        /* a: this.questionAttempts,
        w: quest.adaptive_weight,
        t: timespent,
        u: quest.unit,
        l: quest.lesson, */
      }];
      this.userDB.put('quiz_log', resourse);
    })
  }

  headerCallBack(data){
    //this.getQuestion(data);
    if (data == "timeout"){
      this.processResult();
    }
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

  submitAnswer(){
    let correct = true;
    let u = this.question.userAnswer;
    let a = this.question.correct;

    this.answerPattern[this.question._id] = this.question.pattern;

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

    //if (correct) this.strake++; else this.strake = 0;

    // Get next question
    this.getQuestion();
  }

  private processResult(){
    this.header.stopTimer();

    this.pageService.setState('QUIZ_COMPLETE');

    let X2Data = [];
    
    let corrects = 0;
    
    let questionList:Array<any> = [];
    
    for(let i=0; i < this.userQuestion.length; i++) {
      let que:Question = <Question> this.userQuestion[i];

      questionList.push(que._id);
      
      // days, complexity, isCorrect
      //X2Data.push([ que.adaptive_days, this.C, que.isCorrect ? 1 : 0]);
      X2Data.push(que.isCorrect ? Number(que.isCorrect) : 0);
      //console.log(`X2Data - ${JSON.stringify(X2Data)}`)
      
      let _un = que.unit[0];
      if (this.questionServedUnits[_un].correct == undefined) this.questionServedUnits[_un].correct = 0;
      //if (this.questionServedUnits[_un].strake == undefined) this.questionServedUnits[_un].strake = 0;

      if (que.isCorrect) {
        corrects++;
        this.questionServedUnits[_un].correct++
        //this.questionServedUnits[_un].strake++;
      } else {
        //this.questionServedUnits[_un].strake = 0;   
      }

      // days, complexity, isCorrect
      if (this.questionServedUnits[_un].X2Data == undefined) this.questionServedUnits[_un].X2Data = [];
      //this.questionServedUnits[_un].X2Data.push([ que.adaptive_days, this.C, que.isCorrect ? 1 : 0]);
      this.questionServedUnits[_un].X2Data.push(que.isCorrect ? Number(que.isCorrect) : 0);
    }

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
      //strake        : this.strake,
      settings      : this.settings,
      answerPattern : this.answerPattern,
      extrafeedback : '',
      feedback      : isPassed ? this.messageService.get('congratulations') : this.messageService.get('not_congratulations')
                                
    };

    this.data.marks = this.resultsData.marks;
    this.data.max_mark = this.resultsData.max_mark;

    let subPath:string = this.chapterid.toString();
    if (this.unitid) subPath += "_"+this.unitid;
    if (this.lessonid) subPath += "_"+this.lessonid;
    
    
    let log = `quiz_log_${subPath}`;
    if (this.unitid){
      this.userDB.get(log).then((res:any)=>{
        let p:Array<any> = res[`pattern`];
        if (!p) p = [];
        let pattern:Array<any> = p.slice(p.length-100, p.length);
        pattern = pattern.concat(X2Data);
        
        this.userDB.put(log, {"pattern":pattern});
        
        // Calculating knowledge --------------
        let Knowledge = AdaptiveLearningService.calculateKnowledge(pattern);
        this.userDB.updateKnowledge(this.chapterid, this.unitid, this.lessonid, Knowledge, Number(c_grade));
      }).catch(()=>{
        this.userDB.put(log, {"pattern":X2Data});
        let Knowledge = AdaptiveLearningService.calculateKnowledge(X2Data);
        this.userDB.updateKnowledge(this.chapterid, this.unitid, this.lessonid, Knowledge, Number(c_grade));
      });
    } else {
      this.userDB.updateChapter_Exam_grade(this.chapterid, c_grade);
    }
    let key:string = this.userKey+subPath;
    this.userDB.put(key, this.resultsData);

    // Calc unit knowledge 
    for (let s_u in this.questionServedUnits){
      let log = `quiz_log_${this.chapterid}_${s_u}`
      this.userDB.get(log).then((res:any)=>{
        let p:Array<any> = res['pattern'];
        if (!p) p = [];
        let pattern:Array<any> = p.slice(p.length-100, p.length);
        let s = this.questionServedUnits[s_u];
        pattern = pattern.concat(s.X2Data);
        let s_know = AdaptiveLearningService.calculateKnowledge(pattern);
        let _sd = {
          id:s_u, 
          name:s.unitname,
          result:this.percentage(s.correct, s.count),
          Knowledge: s_know,
          knowledgeColor: this.userDB.getKnowledgeColor(s_know)
        };
        res['pattern'] = pattern;
        this.userDB.put(log, res);
        this.userDB.updateUnitKnowledge(this.chapterid, s_u, _sd.Knowledge, Number(_sd.result));
        if (this.unitid == undefined) this.unitFeedBack.push(_sd);
      }).catch(()=>{
        let s = this.questionServedUnits[s_u];        
        let s_know = AdaptiveLearningService.calculateKnowledge(s.X2Data);
        let _sd = {
          id:s_u,
          name:s.unitname,
          result:this.percentage(s.correct, s.count),
          Knowledge: s_know,
          knowledgeColor: this.userDB.getKnowledgeColor(s_know)
        };
        let res = {};
        res['pattern'] = s.X2Data;
        this.userDB.put(log, res);
        this.userDB.updateUnitKnowledge(this.chapterid, s_u, _sd.Knowledge, Number(_sd.result));
        if (this.unitid == undefined) this.unitFeedBack.push(_sd);
      });
    }

    this.learningPointsService.addPoints(LearningPointsService.EVENT_EXAM_COMPLETE, this.data.marks);
    
    this.showResult = true;
    setTimeout(() => {
      this.updateResultView();
    }, 100);
    if (this.unitid == undefined){
      this.reviewMode = true;      
    }
  }

  private updateResultView(){
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('slide-view');
    let parentElementHeight = bg.clientHeight;
    let parentElementWidth = bg.clientWidth;
    
    if (this.unitid !== undefined) {
      // this.slideEnd.chapter = this.chapterid;
      // this.slideEnd.unit = this.unitid;
      // this.slideEnd.lesson = this.lessonid;
      //this.slideEnd.heading = undefined;
      //this.slideEnd.updateButtons((this.data.marks*100/this.data.max_mark) > 69 ? 'shortnote' : 'lesson');        
      if ( this.resultsData.percentage > 69) {
        this.slideEnd.updateButtons('shortnote');
      } else {
        this.learningPointsService.getBestEvent(
          [LearningPointsService.EVENT_LESSON_VIEW, LearningPointsService.EVENT_ACTIVITY_VIEW]).then(r => {
          let bigButton = 'lesson';
          switch(r) {
            case LearningPointsService.EVENT_LESSON_VIEW: bigButton = 'lesson'; break;
            case LearningPointsService.EVENT_ACTIVITY_VIEW: bigButton = 'activity'; break;
          }
          this.slideEnd.updateButtons(bigButton);
        });
      }
      this.slideEnd.slideScale(parentElementHeight-100, parentElementWidth);

    }
    this.changeRef.markForCheck();    
  }

  reviewStarted = false;
  reviewCurrentSlide = 0;
  startReview(){
    this.canGoNext = false;
    this.canGoPrevious = false;
    if (this.reviewMode){
      this.reviewStarted = true;
      this.showResult = false;
      this.quizreview.showAnswers = false;
      this.quizreview.questions = this.userQuestion;

      this.pageService.setState('QUIZ_REVIEW');
      setTimeout(() => {
        let subs = this.quizreview.emitter.subscribe(r=>{
          this.showResult = true;
          this.reviewStarted = false;
          subs.unsubscribe();
        });
        this.changeRef.markForCheck();    
      }, 1000); 
      this.changeRef.markForCheck();    
    }
  }

  //navigate to next question
  doNextQuestion(){
    if (this.reviewMode){
      this.reviewCurrentSlide++;
      this.startReview();
    }
  }

  //navigate to previous question
  doPrevQuestion(){
    if (this.reviewMode && this.reviewCurrentSlide > 0){
      this.reviewCurrentSlide--;
      this.startReview();
    }
  }

  exitExam(){
    AlertService.alert(this.messageService.get('quit'), this.messageService.get('leave_knowledge_test'), 
    [AlertService.BTN_CONFIRM, AlertService.BTN_NOTCONFIRM]).then(ret=>{
      if (ret == AlertService.BTN_CONFIRM) this.processResult();
    });
  }

  showUnit(uid){
    this.router.navigate(['unit', this.chapterid,  uid ]);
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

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
  question_bank:Question[] = [];
  question_bank_length_array = [];

  current_id = 1;
  question:Question;
  canGoPrevious = false;
  canGoNext = false;

  showResult = false;
  questionAttempts = 0;
  pattern: Array<number>= [];
  answerPattern: Array<Array<number>> = [[]];

  @Input() quizcount:any = 0;
  quizcountArray:number[];
  _t_maxitems = 10;
  _t_rangestart = 1;
  _t_rangeend = 10;
  _t_current = 0;

  status:string = "Loading ..."

  @ViewChild('header') header: QuizHeaderComponent;
  @ViewChild('footer') footer: FooterComponent;
  @ViewChild('view') view: QuizViewComponent;
  @ViewChild('results') resultsPage: QuizResultComponent;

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
    this.question_bank = [];
    this.question_bank_length_array = [];
    this.current_id = 1;
    this.question = undefined;
    this.canGoPrevious = false;
    this.canGoNext = false;
    this.showResult = false;
    this.questionAttempts++;
    this.pattern = [];

    let subPath:string = this.data.chapterid;
    if (this.data.unitid) {
      subPath += "_"+this.data.unitid
      if (this.data.lessonid) {
        subPath += "_"+this.data.lessonid
        //Loading question bank
        this.lessonsDBService.getLessonById(this.data.chapterid, this.data.unitid, this.data.lessonid).then(lesson => {
          this.data.lesson = lesson;
          if (this.data.lesson.exam && this.data.lesson.exam.max){
            this._t_maxitems = this.data.lesson.exam.max;
          }
          //if (this.data.lesson.exam != undefined && this.data.lesson.exam.length > 0){
            this.loadQuestionBank(this.data.chapterid, this.data.unitid, this.data.lessonid).then(val =>{
              this.dataFound = val;
              this.status = '';
            });
          /*} else {
            this.status = 'No quiz available.';      
          }*/
          this.loaded = true;
        });
      }
    } else if (this.data.chapterid) {
      this.loadQuestionBank(this.data.chapterid, null, null).then(val =>{
        this.dataFound = val;
        this.loaded = true;
        this.status = '';
      });

      let key:string = 'lesson_exam_'+subPath;
      this.userdbService.get(key).then((res:any)=>{
        if (res){
          this.settings = res.settings;
          this.questionAttempts = res.tries+1;
        }
      });
    } else {
      this.status = 'No quiz available.';
    }
  }

  /* loadQuestionBank(url: string){
    return new Promise<boolean>((resolve, reject)=>{
      //real data
      this.mcqService.getXmlData(url).subscribe(
        data => {
          this.readXMLfile(data);
          resolve(true);
        },
        error => {
          console.log(error);
          resolve(false);
        },
        () => console.log('Finished loading the question bank')
      );
    });
  } */

  // functions which loads questions from xml file and return a json array of questions
  /* readXMLfile(data){
    const json_q = this.mcqService.convertXmlToJson(data);
    this.settings = this.mcqService.getXmlSettings(data);
    this.header.timer = {timerAvailable: false, timerLength: 0};
    if (json_q.length > 0){
      this.question_bank = json_q;
      if (this.settings && this.settings.time){
        this.header.timer = {timerAvailable: true, timerLength: this.settings.time * 60};
      }
      this.quizcount = this.question_bank.length;
      this.update();
      this.header.startTimer();
    } else {
      this.question_bank = [];
    }
    const length = Math.min(10, this.question_bank.length);
    //this.footer.quizCount = length;
    //this.question_bank_length_array = Array.from(Array(length).keys());
    this.getQuestion(this.current_id);
  } */

  // functions which loads questions from xml file and return a json array of questions
  loadQuestionBank(chapter:number, unit:number, lesson:number){
    return new Promise<boolean>((resolve, reject)=>{
      //const json_q = this.mcqService.convertXmlToJson(data);
      // thi/s.settings = this.mcqService.getXmlSettings(data);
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
          if (data.exam && data.exam.catalog) filter = data.exam.catalog;
          CQBService.getAllQuestions(filter).then((result:any) => {
            let qs = [];
            result.rows.forEach(element => {
              qs.push(element.doc)
            });
            this.renderQuestions(qs).then(r=>resolve(r)).catch(r=>reject(r));
          });
        });
    });
  }

  renderQuestions(result){
    return new Promise<boolean>((resolve, reject)=>{
      let json_q = [];
      json_q = <Array<any>>result;
      this.header.timer = {timerAvailable: false, timerLength: 0
      };
      if (json_q.length > 0){
        this.question_bank = (<Question[]>json_q).slice(0, this._t_maxitems);
        if (this.settings && this.settings.time){
          this.header.timer = {timerAvailable: true, timerLength: this.settings.time * 60};
        }
        this.quizcount = this.question_bank.length;
        this.update();
        this.header.startTimer();
      } else {
        this.question_bank = [];
        this.status = 'No quiz available.';
      }
      const length = Math.min(10, this.question_bank.length);
      if (length > 0) {
        this.getQuestion(this.current_id);
        resolve(true);
      } else {
        reject(false);
      }
    });
  }

  //function to get a new question
  getQuestion(id){
    this.current_id = id;
    this._t_current = id;
    this.pattern.push(id);
    this.question = <Question>this.question_bank[this.current_id - 1];
    if (this.question == undefined) return;
    if (this.question.userAnswer == undefined) this.question.userAnswer = [];
    this.question.id = this.current_id;
    
    this.view.question = this.question;
    this.view.ngOnInit();
    
    this.update();
    if (this.question.multiple){
      this.question.type = 'checkbox';
    } else {
      this.question.type = 'radio';
    }
    this.canGoPrevious = this.canGoNext = false;
    if (this.current_id > 1) this.canGoPrevious = true;
    if (this.current_id < this.question_bank.length) this.canGoNext = true;
    //this.footer.call.emit(JSON.stringify({key: 'update', value: id}));
  }
  //navigate to next question
  doNextQuestion(){
    if (!this.showResult && this.current_id < this.question_bank.length){
      this.getQuestion(this.current_id + 1);
    }
  }
  //navigate to previous question
  doPrevQuestion(){
    if (!this.showResult && this.current_id > 1){
      this.getQuestion(this.current_id - 1);
    }
  }

  headerCallBack(data){
    this.getQuestion(data);
  }

  footerCallBack(data){
    this.getQuestion(data);
  }

  viewCallBack(data){
    if (data == 'submit'){
      this.submitAnswer();
    } else if (data == 'prev'){
      this.doPrevQuestion();
    } else if (data == 'next'){
      this.doNextQuestion();
    } else if (typeof data == 'number'){
      this.getQuestion(data);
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

  update(){
    let h = (this._t_maxitems/2);
    let step = ((Math.floor((this._t_current-1)/h))*h);
    step = Math.max(Math.min(step,this.quizcount-this._t_maxitems), 0);
    
    let c = Math.min(this.quizcount-step, this._t_maxitems);
    c = Math.min(c, this.quizcount);
    this.quizcountArray = Array(<number>c).fill(0).map((x,i)=>i+step+1);
  }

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
    if (this.current_id == this.question_bank.length)
      this.processResult();
    else
      this.doNextQuestion();
  }

  processResult(){
    this.header.stopTimer();

    let corrects = 0;
    this.question_bank.forEach((e:Question) => {
      if (e.isCorrect) corrects++;
    });

    const c_grade = this.grade(corrects, this.question_bank.length, this.settings.maxgrade);
    const isPassed = c_grade >= this.settings.passgrade;

    let o = {
      marks       : c_grade,
      max_mark    : this.settings.maxgrade,
      corrects    : corrects,
      wrongs      : this.question_bank.length - corrects,
      outof       : corrects + '/' + this.question_bank.length,
      percentage  : this.gradePercentage(corrects, this.question_bank.length),
      tries       : this.questionAttempts,
      isPassed    : isPassed,
      pattern     : this.pattern,
      answerPattern : this.answerPattern,
      settings    : this.settings,
      feedback    : isPassed ? 'සුබ පැතුම්. මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම ඉහල මට්ටමක පවතී.' :
                                'මෙම පාඩම සම්බන්දයෙන් ඔබගේ දැනුම සාමාන්‍ය මට්ටමක පවතී.' 
    };
    this.resultsPage.data = o;
    this.resultsPage.lesson = this.lesson;
    this.resultsPage.unitid   = this.data.unitid;
    this.resultsPage.lessonid = this.data.lessonid;

    let subPath:string = this.data.chapterid;
    if (this.data.unitid) subPath += "_"+this.data.unitid
    if (this.data.lessonid) subPath += "_"+this.data.lessonid

    let key:string = 'lesson_exam_'+subPath;
    this.userdbService.put(key, o);
    this.resultsPage.update();

    this.showResult = true;
  }
  
}

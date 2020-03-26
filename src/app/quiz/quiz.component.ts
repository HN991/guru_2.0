import { Component, OnInit, OnDestroy, Input, Output, EventEmitter, ViewChild,
ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Router, Params, ActivatedRoute} from '@angular/router';
import { ChapterListService, mainDB } from '../services/coursedb.service';
import { PageService } from '../services/page.service';
import { UserdbService } from '../services/userdb.service';
import { AlertService } from '../services/alert/alert.service';
import { Common } from '../services/common';
import { AdaptiveLearningService } from '../services/adaptive-learning.service';
import { MessageService } from '../services/message.service';
import { QuizHeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { QuizViewComponent } from './view/view.component';
import { ReviewComponent } from './review/review.component';

import { ChapterQuestionBankService, Question } from '../services/chapter-question-bank.service';

import { EndComponent } from '../lesson/dialogs/end/end.component';
import { LearningPointsService } from '../services/learning-points.service';
import { Lesson } from '../models/lesson.model';
import { HttpClient } from '@angular/common/http';
import { AppDefaultsService } from '../services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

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
  private forceQuit = false;

  chapterid: number;
  unitid: number;
  lessonid: number;
  lesson: Lesson;

  alertProgress: any;

  dataFound: any = false;

  settings: any;
  question_bank_pool: Question[] = [];     // Pool for randomly pick a question. Pop out will happen using this pool.
  userQuestion: Question[] = [];           // Questions that gives to user
  questionServedUnits: Array<Array<any>> = [];    // Served units
  question_maxitems_count = 10;
  servedQuestionCount: number;

  current_id = 1;
  question: Question;
  canGoPrevious = false;
  canGoNext = false;

  showResult = false;
  questionAttempts = 0;
  answerPattern: Array<Array<number>> = [[]];

  @Input() quizcount: any = 0;

  status: string = this.messageService.get('loading');

  quizExceptions: Array<any> = [];
  AdaptiveLearningService

  @ViewChild('header', {static: false}) header: QuizHeaderComponent;
  @ViewChild('footer', {static: false}) footer: FooterComponent;
  @ViewChild('view', {static: false}) view: QuizViewComponent;
  @ViewChild('slideEnd', {static: false}) slideEnd: EndComponent;
  @ViewChild('quizreview', {static: false}) quizreview: ReviewComponent;

  userKey = 'lesson_exam_';

  resultsData: any = {};
  reviewMode = false;

  unitFeedBack: Array<any> = [];
  chapterFeedBack: Array<any> = [];
  tmpChapFeedback: Array<any> = [];

  chapflexwidth = '33%';

  sysQuizProcessCount = 0;
  sysQuiz = [];

  reviewStarted = false;
  reviewCurrentSlide = 0;

  _grade:any;
  subject:any;

  constructor(
      private changeRef: ChangeDetectorRef,
      private route: ActivatedRoute,
      private pageService: PageService,
      private router: Router,
      private userDB: UserdbService,
      private alertService: AlertService,
      private _mainDB: mainDB,
      public http: HttpClient,
      private learningPointsService: LearningPointsService,
      public messageService: MessageService) {

    this._grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
    this.subject = AppDefaultsService.selected_subject;
  }

  ngOnInit() {
    this.pageService.updatePageTitle(this.messageService.get('quiz_3'));
    this.changeRef.markForCheck();
  }

  ngOnDestroy() {
    this.pageService.setState('');
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.route.params.subscribe((value: Params) => {
        let subPath: string = value.chapter;

        if (value.chapter) { this.chapterid = value.chapter; }

        this.unitid = value.unit;
        if (value.unit) { subPath +=  '/' + value.unit; }

        let les_id = value.id;
        if (les_id) {
          if (les_id == 0) les_id = 1;
          this.lessonid = les_id;
          ChapterListService.getLessonById(value.chapter, value.unit, les_id).then(les => this.lesson  = les);
          if (les_id) { subPath +=  '/' + les_id; }
        }

        this.data.path = `assets/data/${Common.variables.path}/` + subPath + '/';
        this.startQuiz();
        this.updateResultView();
      });
    });
    setTimeout(() => {
      const viewHeight: any = document.getElementById('view').clientHeight;
      const slideView: any = document.getElementById('slide-view');
      slideView.style.minHeight = viewHeight + 'px';
    }, 100);
  }

  startQuiz() {
    // loading default
    this.settings = {time: 600, maxgrade: 100, passgrade: 80};
    this.userQuestion = [];
    this.question_bank_pool = [];
    this.unitFeedBack = [];
    this.chapterFeedBack = [];
    this.tmpChapFeedback = [];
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

    let subPath = '';
    if (this.chapterid) { subPath = this.chapterid.toString(); }

    if (this.unitid) {
      // db key for Lesson evaluation
      subPath += '_' + this.unitid
      if (this.lessonid) {
        subPath += '_' + this.lessonid
        // Loading question bank
        ChapterListService.getLessonById(this.chapterid, this.unitid, this.lessonid).then(l => {
          this.data.lesson = l;
          if (this.data.lesson.exam !== undefined && this.data.lesson.exam.length > 0) {
            if (this.data.lesson.exam[0].max) { this.question_maxitems_count = this.data.lesson.exam[0].max; }
            if (this.data.lesson.exam[0].time) { this.settings.time = this.parseTime(this.data.lesson.exam[0].time); }
          }
          this.loadQuestionBank(this.chapterid, this.unitid, this.lessonid).then(val => {
            this.status = '';
            val = Common.shuffleArray(val);
            this.renderQuestions(val).then(r => {
              this.dataFound = this.loaded = true;
            }).catch(r => {
              this.noQuiz();
            });
          });
        })
      }

      this.userDB.get(this.userKey + subPath).then((res: any) => {
        if (res) {
          // this.settings = res.settings;
          if (res.tries) { this.questionAttempts = res.tries + 1; }
          // if (res.strake) this.strake = res.strake;
        }
      }).catch(err => {
        console.log(`No data found for ${this.userKey + subPath}`);
      });
    } else if (this.chapterid) {
      // db key for Chapter evaluation
      this.loadQuestionBank(this.chapterid, null, null).then(val => {
        this.status = '';
        val = Common.shuffleArray(val);

        this.renderQuestions(val).then(r => {
          this.dataFound = this.loaded = true;
        }).catch(r => {
          this.noQuiz();
        });
      }).catch(r => console.log(r));
      this.userKey = 'chapter_exam_';
      this.userDB.get(this.userKey + subPath).then((res: any) => {
        if (res) {
          if (res.tries) { this.questionAttempts = res.tries + 1; }
        }
      }).catch(r => console.log(r));
    } else {
      // loading final wide evaluation
      this.pageService.updatePageTitle(this.messageService.get('final_exam'));
      this.alertProgress = this.alertService.showProgress();
      this.status = '_quiz';
      this.userKey = 'final_exam';
      this._mainDB.get('final_quiz').then((r: any) => {
        this.settings.time = (r.time) ? r.time : this.parseTime('60m');
        if (r.maxgrade) { this.settings.maxgrade = r.maxgrade; }
        if (r.passgrade) { this.settings.passgrade = r.passgrade; }
        this.question_maxitems_count = 40;  // 40 as per the request
        this.getAllForFinalQuiz(r.selector, 1);
        this.userDB.get(this.userKey + subPath).then((res: any) => {
          if (res && res.tries) { this.questionAttempts = res.tries + 1; }
          this.alertProgress.close();
        }).catch(r => {
          console.log(r);
          this.alertProgress.close();
        });
      }).catch(() => {
        this.alertProgress.close();
        this.noQuiz();
      });
    }
  }

  noQuiz() {
    this.status = MessageService.get('no_quizes');
    this.pageService.setState('QUIZ_NOQUIZ');
    this.changeRef.markForCheck();
  }
  private getAllForFinalQuiz(selectors, id) {
    const limit = selectors[id];
    // this.question_maxitems_count += limit;
    const length = Array.from(Object.keys(selectors)).length;
    this.loadQuestionBank(id, null, null).then(val => {
      const t: Array<any> = Common.shuffleArray(val);
      this.sysQuiz = this.sysQuiz.concat(t.slice(0, limit));
      this.sysQuizProcessCount++;
      if (length === this.sysQuizProcessCount) {
        this.renderQuestions(Common.shuffleArray(this.sysQuiz)).then(() => {
          this.dataFound = this.loaded = true;
          this.alertProgress.close();
        }).catch(() => {
          this.alertProgress.close();
          this.noQuiz();
        });
      } else { this.getAllForFinalQuiz(selectors, id + 1); }
    }).catch(r => {
      console.log(r);
      this.sysQuizProcessCount++;
      if (length === this.sysQuizProcessCount) {
        this.renderQuestions(Common.shuffleArray(this.sysQuiz)).then(() => {
          this.dataFound = this.loaded = true;
          this.alertProgress.close();
        }).catch(() => {
          this.noQuiz();
          this.alertProgress.close();
        })
      } else { this.getAllForFinalQuiz(selectors, id + 1); }
    });
  }

  loadQuestionBank(chapter: number, unit: number, lesson: number) {
    return new Promise<any>((resolve, reject) => {
      const CQBService = new ChapterQuestionBankService(this.http);
      console.log('qb subject : ' + Common.variables.selected_subject);
      // CQBService.initialize(Common.variables.selected_grade +  "_" + environment.lang + "_" + Common.variables.selected_subject+"_chap"+chapter+"_qb");
      CQBService.initialize(Common.variables.selected_subject + '_chap' + chapter + '_qb');
      if (unit) {
        CQBService.getQuestions(unit, lesson).then((result: Array<any>) => {
          result.forEach(element => element.chapter = chapter);
          resolve(result);
        });
      } else if (chapter) {
        ChapterListService.getChapterById(chapter).then(data => {
          let filter = [];
          if (this.chapterid && data.exam) {
            if (data.exam.catalog) { filter = data.exam.catalog; }
            if (data.exam.max) { this.question_maxitems_count = data.exam.max; }
            if (data.exam.time) { this.settings.time = this.parseTime(data.exam.time); }
          }
          if (filter.length == 0) {
            data.units.forEach(u => {
              filter.push(u.id);
            });
          }
          CQBService.getAllQuestions(filter).then((result: Array<any>) => {
            result.forEach(element => element.chapter = chapter);
            resolve(result);
          });
        });
 }
    });
  }

  renderQuestions(result) {

    // Duplicates
    const l = result.length;
    const copy = [];
    let x = 0;
    for (let i = 0; i < l; i++) {
      const r = result;
      let have = false;
      let havings = '';
      for (let j = 0; j < copy.length; j++) {
        const c = copy[j];
        if (r.title === c.title) {
          have = true;
          havings = i + ' - ' + j + ' | ' + JSON.stringify(r[i])
          x++;
          break;
        }
      }
      if (have) {
        console.log(havings);
      }
    }
    console.log('Dups - ' + x);

    return new Promise<boolean>((resolve, reject) => {
      let json_q = [];
      let question_bank;
      json_q = <Array<any>>result;
      this.header.timer = {timerAvailable: false, timerLength: 0};
      if (json_q.length > 0) {
        question_bank = <Question[]>json_q;
        this.quizcount = question_bank.length;
        if (this.settings && this.settings.time) {
          this.header.timer = {timerAvailable: true, timerLength: this.settings.time};
        }
        // this.update();
        this.header.startTimer();
        this.pageService.setState('QUIZ_INPROGRESS');
      } else {
        question_bank = [];
        this.noQuiz();
      }

      this.question_bank_pool = question_bank;

      this.quizcount = Math.min(this.question_maxitems_count, this.quizcount);
      if (this.quizcount > 0) {
        this.getQuestion();
        resolve(true);
      } else {
        reject(false);
      }
      this.alertProgress.close();
      this.changeRef.markForCheck();
    });
  }

  // function to get a new question
  pickARandomQuestion(): Question {
    const r = Math.floor(Math.random() * this.question_bank_pool.length);
    const q: Question = <Question>this.question_bank_pool.splice(r, 1)[0];
    this.servedQuestionCount++;
    return q;
  }

  getQuestion() {
    if (this.question_bank_pool.length == 0 || this.quizcount == this.servedQuestionCount) {
      // Goto report
      this.processResult();
      return;
    }

    const quest = this.pickARandomQuestion();
    const cid = quest.chapter;
    const uid = quest.unit[0].toString();

    quest.id = this.userQuestion.length + 1;
    this.userQuestion.push(quest);
    if (quest.userAnswer == undefined) { quest.userAnswer = []; }
    if (quest.multiple) {
      quest.type = 'checkbox';
    } else {
      quest.type = 'radio';
    }

    // Adding into serverd units
    this.getComplexity(cid).then((r: number) => quest.complexity = r).catch(r => console.log(r));

    ChapterListService.getChapterById(cid).then(ch => {
      ChapterListService.getUnitById(cid, uid).then(un => {
        if (!this.questionServedUnits[cid]) { this.questionServedUnits[cid] = []; }
        let s_u = this.questionServedUnits[cid][uid];
        if (s_u == undefined) {
          s_u = {count: 1, correct: 0, unitname: un.name, chaptername: ch.name};
        } else {
          s_u.count++;
        }
        this.questionServedUnits[cid][uid] = s_u;
      });
    });

    const progress = this.alertService.showProgress();

    let T = 0;
    const qid = cid + '_' + quest._id;
    this.userDB.get('quiz_log').then((res: any) => {
      if (res[qid] == undefined) {
        res[qid] = [];
        T = 1;
      } else {
        const l = res[qid];
        const d = l[l.length - 1].a;
        T = this.dateDiffInDays(new Date(d), new Date()) + 1;
      }
      quest.adaptive_days = T;
      this._setQuestion(quest);
      progress.close();
    }).catch(r => {
      const res = {};
      res[qid] = [];
      T = 1;
      quest.adaptive_days = T;
      // this.updateAdaptiveValues(quest, qid, T, res);
      progress.close();
      this._setQuestion(quest);
    });

  }

  private getComplexity(chapter) {
    return new Promise((resolve, reject) => {
      let U = 0;
      let L = 0;
      const r = ChapterListService.getChapterById(chapter).then(r => {
        U = r.units.size;                   // get units count for the specific chapter
        r.units.forEach((element: any) => {
            L += element.lessons.size;      // get lessons count for the specific chapter
        });
        resolve(L + Math.pow(U, 2));        // calculate and return complexity value based on (C = L + U^2)
      });
    });
  }

  private _setQuestion(quest) {
    this.view.question = quest;
    this.view.qnumber = `${this.servedQuestionCount} / ${this.quizcount}`;
    this.view.ngOnInit();
    this.question = quest;
    this.question.timestarted = (new Date()).getTime();
    this.view.changeRef.markForCheck();
    this.changeRef.markForCheck();
  }

  private updateAdaptiveValues(quest: Question) {
    // Calculate adaptive weight for a question - Weighted Moving average
    const timespent = Math.floor((  (new Date()).getTime() - quest.timestarted) / 1000);
    quest.adaptive_weight = AdaptiveLearningService.calculateWeight(quest.adaptive_days, quest.complexity);
    quest.timespent = timespent;
    const k = `${quest.chapter}_${this.unitid}`;
    this.userDB.get('quiz_log').then((resourse: any) => {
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
    }).catch(e => {
      const resourse = {};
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

  headerCallBack(data) {
    // this.getQuestion(data);
    if (data == 'submit') {
      this.submitAnswer();
    } else if (data == 'timeout') {
      this.processResult();
    } else if (data == 'exit') {
      this.exitExam();
    }
  }

  footerCallBack(data) {
    // this.getQuestion(data);
  }

  viewCallBack(data) {
    if (data == 'submit') {
      this.submitAnswer();
    } else if (data == 'prev') {
      this.doPrevQuestion();
    } else if (data == 'next') {
      this.doNextQuestion();
    } else if (typeof data == 'number') {
      this.getQuestion();
    }
  }

  submitAnswer() {
    let correct = true;
    const u = this.question.userAnswer;
    const a = this.question.correct;

    this.answerPattern[this.question._id] = this.question.pattern;

    // Mark mcq
    let found = 0;
    for (let i = 0; i < u.length; i++) {
      for (let j = 0; j < a.length; j++) {
        if (u[i] == a[j]) {
          found++;
          break;
        }
      }
    }
    if (found != a.length) { correct = false; }
    this.question.isCorrect = correct;

    // if (correct) this.strake++; else this.strake = 0;

    // Get next question
    this.getQuestion();
  }

  private processResult() {
    this.header.stopTimer();

    this.pageService.setState('QUIZ_COMPLETE');

    const X2Data = [];

    let corrects = 0;

    const questionList: Array<any> = [];

    for (let i = 0; i < this.userQuestion.length; i++) {
      const que: Question = <Question> this.userQuestion[i];

      questionList.push(que._id);

      // days, complexity, isCorrect
      X2Data.push(que.isCorrect ? Number(que.isCorrect) : 0);

      const _ch = que.chapter;
      const _un = que.unit[0];
      if (this.questionServedUnits[_ch][_un].correct == undefined) { this.questionServedUnits[_ch][_un].correct = 0; }

      if (que.isCorrect) {
        corrects++;
        this.questionServedUnits[_ch][_un].correct++;
      }

      // days, complexity, isCorrect
      if (this.questionServedUnits[_ch][_un].X2Data == undefined) { this.questionServedUnits[_ch][_un].X2Data = []; }
      this.questionServedUnits[_ch][_un].X2Data.push(que.isCorrect ? Number(que.isCorrect) : 0);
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
      // strake        : this.strake,
      settings      : this.settings,
      answerPattern : this.answerPattern,
      extrafeedback : '',
      feedback      : isPassed ? this.messageService.get('congratulations') : this.messageService.get('not_congratulations')

    };

    this.data.marks = this.resultsData.marks;
    this.data.max_mark = this.resultsData.max_mark;
    let subPath = '';
    if (this.chapterid) {
      subPath += this.chapterid.toString();
      if (this.unitid) { subPath += '_' + this.unitid; }
      if (this.lessonid) { subPath += '_' + this.lessonid; }
    } else { subPath = '_quiz'; }

    const log = `quiz_log_${subPath}`;
    if (this.unitid) {
      this.userDB.get(log).then((res: any) => {
        let p: Array<any> = res[`pattern`];
        if (!p) { p = []; }
        let pattern: Array<any> = p.slice(p.length - 100, p.length);
        pattern = pattern.concat(X2Data);

        this.userDB.put(log, {'pattern': pattern});

        // Calculating knowledge --------------
        const Knowledge = AdaptiveLearningService.calculateKnowledge(pattern);
        this.userDB.updateKnowledge(this.chapterid, this.unitid, this.lessonid, Knowledge, Number(c_grade));
      }).catch(() => {
        this.userDB.put(log, {'pattern': X2Data});
        const Knowledge = AdaptiveLearningService.calculateKnowledge(X2Data);
        this.userDB.updateKnowledge(this.chapterid, this.unitid, this.lessonid, Knowledge, Number(c_grade));
      });
    } else if (this.chapterid) {
      this.userDB.updateChapter_Exam_grade(this.chapterid, c_grade);
    } else {
      this.userDB.updateFinal_Exam_grade(c_grade);
    }
    const key: string = this.userKey + subPath;
    this.userDB.put(key, this.resultsData);

    // Calc unit knowledge
    this.tmpChapFeedback = [];
    for (const s_c in this.questionServedUnits) {
      this.tmpChapFeedback[s_c] = {
        icon: `course${s_c}.svg`
      };
      for (const s_u in this.questionServedUnits[s_c]) {
        const log = `quiz_log_${s_c}_${s_u}`
        this.userDB.get(log).then((res: any) => {
          this.updateUnitKnowledges(s_c, s_u, res);
        }).catch(() => {
          this.updateUnitKnowledges(s_c, s_u);
        });
      }
      /* let _cd = {
        id:s_c,
        name: chaptername,
        icon: `course${s_c}.svg`,
        result: c_res/this.questionServedUnits[s_c].length,
        Knowledge: c_know,
        knowledgeColor: this.userDB.getKnowledgeColor(c_know)
      }
      if (this.chapterid === undefined) this.tmpChapFeedback.push(_cd); */
    }

    this.learningPointsService.addPoints(LearningPointsService.EVENT_EXAM_COMPLETE, this.data.marks);

    this.showResult = true;
    setTimeout(() => this.updateResultView(), 100);
    if (this.unitid == undefined) {
      this.reviewMode = true;
    }
  }

  private updateUnitKnowledges(s_c, s_u, res = {pattern: []}) {
    const log = `quiz_log_${s_c}_${s_u}`
    let p: Array<any> = res['pattern'];
    if (!p) { p = []; }
    let pattern: Array<any> = p.slice(p.length - 100, p.length);
    const s = this.questionServedUnits[s_c][s_u];
    pattern = pattern.concat(s.X2Data);
    const s_know = AdaptiveLearningService.calculateKnowledge(pattern);
    const _sd = {
      id: s_u,
      name: s.unitname,
      result: this.percentage(s.correct, s.count),
      knowledge: s_know,
      knowledgeColor: this.userDB.getKnowledgeColor(s_know)
    };

    // if this is a final wide quiz ----------
    if (this.chapterid === undefined) {
      let c_know = 0;
      let c_res = 0;
      let _cd: any = {};
      if (this.tmpChapFeedback[s_c]) {
        _cd = this.tmpChapFeedback[s_c];
        if (_cd.result) { c_res = _cd.result; }
        if (_cd.knowledge) { c_know = _cd.knowledge; }
      }
      c_res += _sd.result;
      c_know += s_know;

      _cd.id = s_c;
      _cd.name = s.chaptername;
      _cd.result = c_res / this.questionServedUnits[s_c].length;
      _cd.knowledge = c_know;
      _cd.knowledgeColor = this.userDB.getKnowledgeColor(c_know);

      this.tmpChapFeedback[s_c] = _cd;

      switch (Common.arrayRealLength(this.tmpChapFeedback)) {
        case 1:
          this.chapflexwidth = '98%';
          break;
        case 2:
          this.chapflexwidth = '48%';
          break;
        default:
          this.chapflexwidth = '31%';
          break;
      }

      this.chapterFeedBack = [];
      this.tmpChapFeedback.forEach(element => {
        if (element !== undefined) {
          this.chapterFeedBack.push(element);
        }
      });

    }
    // ----------------------------------------

    res['pattern'] = pattern;
    this.userDB.put(log, res);
    this.userDB.updateUnitKnowledge(s_c, s_u, _sd.knowledge, Number(_sd.result));
    if (this.unitid === undefined && this.chapterid !== undefined) { this.unitFeedBack.push(_sd); }

    this.changeRef.markForCheck();
  }

  private updateResultView() {
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('slide-view');
    const parentElementHeight = bg.clientHeight;
    const parentElementWidth = bg.clientWidth;

    if (this.unitid !== undefined) {
      if ( this.resultsData.percentage > 69) {
        this.slideEnd.updateButtons('shortnote');
      } else {
        this.learningPointsService.getBestEvent(
          [LearningPointsService.EVENT_LESSON_VIEW, LearningPointsService.EVENT_ACTIVITY_VIEW]).then(r => {
          let bigButton = 'lesson';
          switch (r) {
            case LearningPointsService.EVENT_LESSON_VIEW: bigButton = 'lesson'; break;
            case LearningPointsService.EVENT_ACTIVITY_VIEW: bigButton = 'activity'; break;
          }
          this.slideEnd.updateButtons(bigButton);
        });
      }
      this.slideEnd.slideScale(parentElementHeight - 100, parentElementWidth);

    }
    this.changeRef.markForCheck();
  }
  startReview() {
    this.canGoNext = false;
    this.canGoPrevious = false;
    if (this.reviewMode) {
      this.reviewStarted = true;
      this.showResult = false;
      this.quizreview.showAnswers = false;
      this.quizreview.questions = this.userQuestion;

      this.pageService.setState('QUIZ_REVIEW');
      setTimeout(() => {
        const subs = this.quizreview.emitter.subscribe(r => {
          this.showResult = true;
          this.reviewStarted = false;
          subs.unsubscribe();
        });
        this.changeRef.markForCheck();
      }, 1000);
      this.changeRef.markForCheck();
    }
  }

  // navigate to next question
  doNextQuestion() {
    if (this.reviewMode) {
      this.reviewCurrentSlide++;
      this.startReview();
    }
  }

  // navigate to previous question
  doPrevQuestion() {
    if (this.reviewMode && this.reviewCurrentSlide > 0) {
      this.reviewCurrentSlide--;
      this.startReview();
    }
  }

  exitExam() {
    this.alertService.alert(this.messageService.get('quit'), this.messageService.get('leave_knowledge_test'),
    [this.alertService.BTN_CONFIRM, this.alertService.BTN_NOTCONFIRM]).then(ret => {
      if (ret == this.alertService.BTN_CONFIRM) { this.processResult(); }
    });
  }

  showUnit(uid) {
    this.router.navigate(['unit', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.chapterid,  uid ]);
  }

  showChapter(cid) {
    this.router.navigate(['chapter', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, cid ]);
  }

  private resultCallBack(data) {
    this.showResult = false;
    if (data == 'retry') {
      this.startQuiz();
    } else {
      this.chapterid;
      this.unitid;
      this.router.navigate(['unit', AppDefaultsService.selected_grade, AppDefaultsService.selected_subject, this.chapterid, this.data.id ]);
    }
  }

  // support functions
  private grade(a, c, m) {
    return Math.round(a * m / c);
  }
  private percentage(val, max) {
    return Math.round(val * 100 / max);
  }
  private parseTime(timestamp: any) {
    if (typeof timestamp == 'number') {
      return timestamp;
    } else if (typeof timestamp == 'string') {
      let finalTime = 0;
      const tsplits: Array<any> = timestamp.split(':');
      for (let i = 0; i < tsplits.length; i++) {
        const t = tsplits[0];
        if (t.substr(-1) == 's') {
          finalTime += Number(t.substr(0, t.length - 1));
        } else if (t.substr(-1) == 'm') {
          finalTime += Number(t.substr(0, t.length - 1)) * 60;
        } else if (t.substr(-1) == 'h') {
          finalTime += Number(t.substr(0, t.length - 1)) * 3600;
        }
      }
      return finalTime;
    }
  }
  private dateDiffInDays(a, b) {
    const _MS_PER_DAY = 1000 * 60 * 60 * 24;
    const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.floor((utc2 - utc1) / _MS_PER_DAY);
  }

}

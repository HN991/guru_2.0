import { Component, Input, Output, NgModule, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MCQService } from './services/mcq.service';
import { ChapterListService } from '../../services/coursedb.service';
import { MessageService} from '../../services/message.service';
import { Common } from 'src/app/services/common';

@Component({
  selector: 'mcq-window',
  templateUrl: './mcq.component.html',
  styleUrls: ['./mcq.component.scss'],
  providers: [MCQService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MCQComponent {
  question_bank;
  /*
  *****current question info****
  */

  current_id = 1; // integer
  question;
  options = [];
  q_type;
  /*
  ****** Show Answer ****
  */
  safeDefaultStyle; // css for default answer
  safePickStyle; // css propery when answer is picked
  safeCorrectStyle; // css property for correct answer
  safeWrongStyle; // css property for wrong answer

  isExplained = false;

  @Input() data: any = {};
  @Output() callBack: EventEmitter<Object> = new EventEmitter();

  constructor(private sanitizer: DomSanitizer,
    private mcqService: MCQService,
    private changeRef: ChangeDetectorRef,
    public messageService: MessageService
  ) {
    this.safeDefaultStyle = this.sanitizer.bypassSecurityTrustStyle('');
    this.safePickStyle = this.sanitizer.bypassSecurityTrustStyle('background-color:#344273;');
    this.safeCorrectStyle = this.sanitizer.bypassSecurityTrustStyle('background-color:green;');
    this.safeWrongStyle = this.sanitizer.bypassSecurityTrustStyle('background-color:red;');
  }
  ngOnInit() {
    this.data.path = `assets/data/${Common.variables.path}/` + this.data.chapterid + '_' + this.data.unitid + '_' + this.data.lessonid + '/';

    ChapterListService.getLessonById(this.data.chapterid, this.data.unitid, this.data.lessonid)
    .then(l => {
      this.data.lesson = l;

      // load the question bank
      this.loadQuestionBank(this.data.path + this.data.lesson.exam[0].data.url);
    });

    // show loading animation here while question bank is loading
  }

  /*
  **** click handlers ***
  */
  // navigate to next question
  doNextQuestion() {
    if (this.current_id < this.question_bank.length) {
      this.getQuestion(this.current_id + 1);
    }

  }

  // navigate to previous question
  doPrevQuestion() {
    if (this.current_id > 1) {
      this.getQuestion(this.current_id - 1);
    }

  }

  // show answer
  doShowAnswer() {
    if (this.question.userAnswer.length > 0) {
      this.question.userAnswer.sort();
      if (this.question.userAnswer.join('') === this.question.answers.join('')) {
        // alert("Correct Answer");
      } else {
        // alert("Wrong Answer");
      }
      this.question.isAnswered = true;

    } else {
      alert('Please select an answer');
    }
  }
  // show explanation
  doExplanation() {
    this.isExplained = !this.isExplained ;
  }
  // select unsect answers
  doChange(event) {
    const target = event.target;
    const checkedIndex = parseInt(target.value);
    if (this.q_type == 'checkbox') {
      if (target.checked) {
        this.question.userAnswer.push(checkedIndex);
      } else {
        const index = this.question.userAnswer.indexOf(checkedIndex);
        if (index > -1) {
          this.question.userAnswer.splice(index, 1);
        }
      }
    } else {
      this.question.userAnswer = [checkedIndex];
    }
  }

  // function to get a new question
  getQuestion(id) {
    this.current_id = id;
    this.question = this.question_bank[this.current_id - 1];
    this.options = this.question.options;
    if (this.question.hasMultiAnswers) {
      this.q_type = 'checkbox';
    } else {
      this.q_type = 'radio';
    }
    this.isExplained = false;
  }

  // functions which loads questions from xml file and return a json array of questions
  startComponent(data) {
    const json_q = this.mcqService.convertXmlToJson(data);
    if (json_q.length > 0) {
      this.question_bank = json_q;
    } else {
      this.question_bank = [];
    }
    this.getQuestion(this.current_id);
  }

  loadQuestionBank(url: string) {
    // real data
    this.mcqService.getXmlData(url).subscribe(
      data => this.startComponent(data),
      error => console.log(error),
      () => console.log('Finished loading the question bank')
    );
  }
}

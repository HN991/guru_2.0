"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
var core_1 = require("@angular/core");
var platform_browser_1 = require("@angular/platform-browser");
var db_service_1 = require("../../services/db.service");
var header_component_1 = require("./header/header.component");
var view_component_1 = require("./view/view.component");
var result_component_1 = require("./result/result.component");
var mcq_service_1 = require("./mcq/services/mcq.service");
var QuizComponent = (function () {
    function QuizComponent(sanitizer, mcqService, db) {
        this.sanitizer = sanitizer;
        this.mcqService = mcqService;
        this.db = db;
        this.data = {};
        this.callBack = new core_1.EventEmitter();
        this.loaded = false;
        this.dataFound = false;
        this.question_bank = [];
        this.question_bank_length_array = [];
        this.current_id = 1;
        this.canGoPrevious = false;
        this.canGoNext = false;
        this.showResult = false;
        this.questionAttempts = 0;
        this.pattern = [];
    }
    QuizComponent.prototype.ngOnInit = function () {
        this.data.path = "assets/data/" + this.data.chapterid + "/" + this.data.unitid + "/" + this.data.lessonid + "/";
        this.startQuiz();
    };
    QuizComponent.prototype.startQuiz = function () {
        var _this = this;
        this.settings;
        this.question_bank = [];
        this.question_bank_length_array = [];
        this.current_id = 1;
        this.question;
        this.canGoPrevious = false;
        this.canGoNext = false;
        this.showResult = false;
        this.questionAttempts++;
        this.pattern = [];
        this.db.getLessonById(this.data.chapterid, this.data.unitid, this.data.lessonid).then(function (lesson) {
            _this.data.lesson = lesson;
            if (_this.data.lesson.exam != undefined && _this.data.lesson.exam.length > 0) {
                _this.loadQuestionBank(_this.data.path + _this.data.lesson.exam[0].data.url);
                _this.dataFound = true;
            }
            _this.loaded = true;
        });
    };
    QuizComponent.prototype.loadQuestionBank = function (url) {
        var _this = this;
        this.mcqService.getXmlData(url).subscribe(function (data) { return _this.readXMLfile(data); }, function (error) { return alert(error); }, function () { return console.log("Finished loading the question bank"); });
    };
    QuizComponent.prototype.getQuestion = function (id) {
        this.current_id = id;
        this.pattern.push(id);
        this.question = this.question_bank[this.current_id - 1];
        this.question.id = this.current_id;
        if (this.question.hasMultiAnswers) {
            this.question.type = "checkbox";
        }
        else {
            this.question.type = "radio";
        }
        this.canGoPrevious = this.canGoNext = false;
        if (this.current_id > 1)
            this.canGoPrevious = true;
        if (this.current_id < this.question_bank.length - 1)
            this.canGoNext = true;
        this.view.ngOnInit();
    };
    QuizComponent.prototype.readXMLfile = function (data) {
        var json_q = this.mcqService.convertXmlToJson(data);
        this.settings = this.mcqService.getXmlSettings(data);
        this.header.timer = { timerAvailable: false, timerLength: 0 };
        if (json_q.length > 0) {
            this.question_bank = json_q;
            if (this.settings && this.settings.time) {
                this.header.timer = { timerAvailable: true, timerLength: this.settings.time * 60 };
            }
            this.header.startTimer();
        }
        else {
            this.question_bank = [];
        }
        var length = Math.min(10, this.question_bank.length);
        this.question_bank_length_array = Array.from(Array(length).keys());
        this.getQuestion(this.current_id);
    };
    QuizComponent.prototype.doNextQuestion = function () {
        if (!this.showResult && this.current_id < this.question_bank.length) {
            this.getQuestion(this.current_id + 1);
        }
    };
    QuizComponent.prototype.doPrevQuestion = function () {
        if (!this.showResult && this.current_id > 1) {
            this.getQuestion(this.current_id - 1);
        }
    };
    QuizComponent.prototype.headerCallBack = function (data) {
        this.getQuestion(data);
    };
    QuizComponent.prototype.viewCallBack = function (data) {
        if (data == "submit") {
            var correct = true;
            var u = this.question.userAnswer;
            var a = this.question.answers;
            if (u.length != a.length)
                correct = false;
            else {
                var found = 0;
                for (var i = 0; i < u.length; i++) {
                    for (var j = 0; j < a.length; j++) {
                        if (u[i] == a[j]) {
                            found++;
                            break;
                        }
                    }
                }
                if (found != a.length)
                    correct = false;
            }
            this.question.correct = correct;
            if (this.current_id == this.question_bank.length)
                this.processResult();
            else
                this.doNextQuestion();
        }
    };
    QuizComponent.prototype.processResult = function () {
        this.header.stopTimer();
        var corrects = 0;
        this.question_bank.forEach(function (e) {
            if (e.correct)
                corrects++;
        });
        var c_grade = this.grade(corrects, this.question_bank.length, this.settings.maxgrade);
        var isPassed = c_grade >= this.settings.passgrade;
        this.resultsPage.data = {
            marks: c_grade,
            max_mark: this.settings.maxgrade,
            outof: corrects + "/" + this.question_bank.length,
            percentage: this.gradePercentage(corrects, this.question_bank.length),
            tries: this.questionAttempts,
            isPassed: isPassed,
            feedback: "ඔබ පරීක්ෂණයෙන් " + (!isPassed ? "අ" : "") + "සමත් වී ඇත"
        };
        this.showResult = true;
    };
    QuizComponent.prototype.grade = function (a, c, m) {
        return Math.round(a * m / c);
    };
    QuizComponent.prototype.gradePercentage = function (a, m) {
        return Math.round(a * 100 / m).toString() + "%";
    };
    QuizComponent.prototype.resultCallBack = function (data) {
        this.showResult = false;
        if (data == "retry") {
            this.startQuiz();
        }
        else {
        }
    };
    return QuizComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], QuizComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], QuizComponent.prototype, "callBack", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Boolean)
], QuizComponent.prototype, "loaded", void 0);
__decorate([
    core_1.ViewChild('header'),
    __metadata("design:type", header_component_1.QuizHeaderComponent)
], QuizComponent.prototype, "header", void 0);
__decorate([
    core_1.ViewChild('view'),
    __metadata("design:type", view_component_1.QuizViewComponent)
], QuizComponent.prototype, "view", void 0);
__decorate([
    core_1.ViewChild('results'),
    __metadata("design:type", result_component_1.QuizResultComponent)
], QuizComponent.prototype, "resultsPage", void 0);
QuizComponent = __decorate([
    core_1.Component({
        selector: 'app-quiz',
        templateUrl: './quiz.component.html',
        styleUrls: ['./quiz.component.scss']
    }),
    __metadata("design:paramtypes", [platform_browser_1.DomSanitizer, mcq_service_1.MCQService, db_service_1.DB])
], QuizComponent);
exports.QuizComponent = QuizComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVpei5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJxdWl6LmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUF5RjtBQUN6Riw4REFBeUQ7QUFDekQsd0RBQTJFO0FBRTNFLDhEQUEyRTtBQUMzRSx3REFBdUU7QUFDdkUsOERBQTJFO0FBRTNFLDBEQUE0RTtBQU81RSxJQUFhLGFBQWE7SUF3QnhCLHVCQUFvQixTQUF1QixFQUFVLFVBQXFCLEVBQVUsRUFBSztRQUFyRSxjQUFTLEdBQVQsU0FBUyxDQUFjO1FBQVUsZUFBVSxHQUFWLFVBQVUsQ0FBVztRQUFVLE9BQUUsR0FBRixFQUFFLENBQUc7UUF2QmhGLFNBQUksR0FBTyxFQUFFLENBQUM7UUFDYixhQUFRLEdBQXdCLElBQUksbUJBQVksRUFBRSxDQUFDO1FBQ3BELFdBQU0sR0FBVyxLQUFLLENBQUM7UUFFaEMsY0FBUyxHQUFHLEtBQUssQ0FBQztRQUdsQixrQkFBYSxHQUFHLEVBQUUsQ0FBQztRQUNuQiwrQkFBMEIsR0FBRyxFQUFFLENBQUM7UUFFaEMsZUFBVSxHQUFHLENBQUMsQ0FBQztRQUVmLGtCQUFhLEdBQUcsS0FBSyxDQUFDO1FBQ3RCLGNBQVMsR0FBRyxLQUFLLENBQUM7UUFFbEIsZUFBVSxHQUFHLEtBQUssQ0FBQztRQUNuQixxQkFBZ0IsR0FBVSxDQUFDLENBQUM7UUFDNUIsWUFBTyxHQUFnQixFQUFFLENBQUM7SUFNbUUsQ0FBQztJQUU5RixnQ0FBUSxHQUFSO1FBQ0UsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLEdBQUcsY0FBYyxHQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxHQUFDLEdBQUcsR0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBQyxHQUFHLEdBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLEdBQUMsR0FBRyxDQUFDO1FBQ3BHLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztJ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Q0FBQyxDQUFDLEdBQUMsR0FBRyxHQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsRUFBRSxHQUFHLEdBQUcsQ0FBQztJQUM5QyxDQUFDO0lBRUQsc0NBQWMsR0FBZCxVQUFlLElBQUk7UUFDakIsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7UUFDeEIsRUFBRSxDQUFDLENBQUMsSUFBSSxJQUFJLE9BQU8sQ0FBQyxDQUFBLENBQUM7WUFDbkIsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDO1FBQ25CLENBQUM7UUFBQyxJQUFJLENBQUMsQ0FBQztRQUVSLENBQUM7SUFDSCxDQUFDO0lBQ0gsb0JBQUM7QUFBRCxDQUFDLEFBdkxELElBdUxDO0FBdExVO0lBQVIsWUFBSyxFQUFFOzsyQ0FBZTtBQUNiO0lBQVQsYUFBTSxFQUFFOzhCQUFVLG1CQUFZOytDQUE4QjtBQUNwRDtJQUFSLFlBQUssRUFBRTs7NkNBQXdCO0FBaUJYO0lBQXBCLGdCQUFTLENBQUMsUUFBUSxDQUFDOzhCQUFRLHNDQUFtQjs2Q0FBQztBQUM3QjtJQUFsQixnQkFBUyxDQUFDLE1BQU0sQ0FBQzs4QkFBTSxrQ0FBaUI7MkNBQUM7QUFDcEI7SUFBckIsZ0JBQVMsQ0FBQyxTQUFTLENBQUM7OEJBQWEsc0NBQW1CO2tEQUFDO0FBdEIzQyxhQUFhO0lBTHpCLGdCQUFTLENBQUM7UUFDVCxRQUFRLEVBQUUsVUFBVTtRQUNwQixXQUFXLEVBQUUsdUJBQXVCO1FBQ3BDLFNBQVMsRUFBRSxDQUFDLHVCQUF1QixDQUFDO0tBQ3JDLENBQUM7cUNBeUIrQiwrQkFBWSxFQUFxQix3QkFBVSxFQUFhLGVBQUU7R0F4QjlFLGFBQWEsQ0F1THpCO0FBdkxZLHNDQUFhIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tcG9uZW50LCBPbkluaXQsIElucHV0LCBPdXRwdXQsIEV2ZW50RW1pdHRlciwgVmlld0NoaWxkfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IERvbVNhbml0aXplciB9IGZyb20gJ0Bhbmd1bGFyL3BsYXRmb3JtLWJyb3dzZXInO1xuaW1wb3J0IHsgREIgfSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZnJvbSAnLi4vLi4vc2VydmljZXMvZGIuc2VydmljZSc7XG5cbmltcG9ydCB7IFF1aXpIZWFkZXJDb21wb25lbnQgfSAgICAgICAgICAgIGZyb20gJy4vaGVhZGVyL2hlYWRlci5jb21wb25lbnQnO1xuaW1wb3J0IHsgUXVpelZpZXdDb21wb25lbnQgfSAgICAgICAgICAgICAgZnJvbSAnLi92aWV3L3ZpZXcuY29tcG9uZW50JztcbmltcG9ydCB7IFF1aXpSZXN1bHRDb21wb25lbnQgfSAgICAgICAgICAgIGZyb20gJy4vcmVzdWx0L3Jlc3VsdC5jb21wb25lbnQnO1xuXG5pbXBvcnQgeyBNQ1FTZXJ2aWNlIH0gICAgICAgICAgICAgICAgICAgICBmcm9tICcuL21jcS9zZXJ2aWNlcy9tY3Euc2VydmljZSc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1xdWl6JyxcbiAgdGVtcGxhdGVVcmw6ICcuL3F1aXouY29tcG9uZW50Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9xdWl6LmNvbXBvbmVudC5zY3NzJ11cbn0pXG5leHBvcnQgY2xhc3MgUXVpekNvbXBvbmVudCBpbXBsZW1lbnRzIE9uSW5pdCB7XG4gIEBJbnB1dCgpIGRhdGE6YW55ID0ge307XG4gIEBPdXRwdXQoKSBjYWxsQmFjazpFdmVudEVtaXR0ZXI8T2JqZWN0PiA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcbiAgQElucHV0KCkgbG9hZGVkOmJvb2xlYW4gPSBmYWxzZTtcbiAgXG4gIGRhdGFGb3VuZCA9IGZhbHNlO1xuXG4gIHNldHRpbmdzOmFueTtcbiAgcXVlc3Rpb25fYmFuayA9IFtdO1xuICBxdWVzdGlvbl9iYW5rX2xlbmd0aF9hcnJheSA9IFtdO1xuXG4gIGN1cnJlbnRfaWQgPSAxOy8vaW50ZWdlclxuICBxdWVzdGlvbjtcbiAgY2FuR29QcmV2aW91cyA9IGZhbHNlOyBcbiAgY2FuR29OZXh0ID0gZmFsc2U7XG5cbiAgc2hvd1Jlc3VsdCA9IGZhbHNlO1xuICBxdWVzdGlvbkF0dGVtcHRzOm51bWJlciA9IDA7XG4gIHBhdHRlcm46QXJyYXk8bnVtYmVyPj0gW107XG5cbiAgQFZpZXdDaGlsZCgnaGVhZGVyJykgaGVhZGVyOlF1aXpIZWFkZXJDb21wb25lbnQ7XG4gIEBWaWV3Q2hpbGQoJ3ZpZXcnKSB2aWV3OlF1aXpWaWV3Q29tcG9uZW50O1xuICBAVmlld0NoaWxkKCdyZXN1bHRzJykgcmVzdWx0c1BhZ2U6UXVpelJlc3VsdENvbXBvbmVudDtcblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIHNhbml0aXplcjogRG9tU2FuaXRpemVyLCBwcml2YXRlIG1jcVNlcnZpY2U6TUNRU2VydmljZSwgcHJpdmF0ZSBkYjpEQikgeyB9XG5cbiAgbmdPbkluaXQoKSB7XG4gICAgdGhpcy5kYXRhLnBhdGggPSBcImFzc2V0cy9kYXRhL1wiK3RoaXMuZGF0YS5jaGFwdGVyaWQrXCIvXCIrdGhpcy5kYXRhLnVuaXRpZCtcIi9cIit0aGlzLmRhdGEubGVzc29uaWQrXCIvXCI7XG4gICAgdGhpcy5zdGFydFF1aXooKTtcbiAgfVxuIFxuICBzdGFydFF1aXooKXtcbiAgICB0aGlzLnNldHRpbmdzO1xuICAgIHRoaXMucXVlc3Rpb25fYmFuayA9IFtdO1xuICAgIHRoaXMucXVlc3Rpb25fYmFua19sZW5ndGhfYXJyYXkgPSBbXTtcbiAgICB0aGlzLmN1cnJlbnRfaWQgPSAxO1xuICAgIHRoaXMucXVlc3Rpb247XG4gICAgdGhpcy5jYW5Hb1ByZXZpb3VzID0gZmFsc2U7IFxuICAgIHRoaXMuY2FuR29OZXh0ID0gZmFsc2U7XG4gICAgdGhpcy5zaG93UmVzdWx0ID0gZmFsc2U7XG4gICAgdGhpcy5xdWVzdGlvbkF0dGVtcHRzKys7XG4gICAgdGhpcy5wYXR0ZXJuID0gW107XG4gICAgdGhpcy5kYi5nZXRMZXNzb25CeUlkKHRoaXMuZGF0YS5jaGFwdGVyaWQsdGhpcy5kYXRhLnVuaXRpZCx0aGlzLmRhdGEubGVzc29uaWQpLnRoZW4obGVzc29uID0+IHtcbiAgICAgIHRoaXMuZGF0YS5sZXNzb24gPSBsZXNzb247XG4gICAgICBpZiAodGhpcy5kYXRhLmxlc3Nvbi5leGFtICE9IHVuZGVmaW5lZCAmJiB0aGlzLmRhdGEubGVzc29uLmV4YW0ubGVuZ3RoID4gMCl7XG4gICAgICAgIHRoaXMubG9hZFF1ZXN0aW9uQmFuayh0aGlzLmRhdGEucGF0aCArIHRoaXMuZGF0YS5sZXNzb24uZXhhbVswXS5kYXRhLnVybCk7XG4gICAgICAgIHRoaXMuZGF0YUZvdW5kID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICB9KTtcbiAgfVxuXG4gIGxvYWRRdWVzdGlvbkJhbmsodXJsOnN0cmluZyl7XG4gICAgLy9yZWFsIGRhdGFcbiAgICB0aGlzLm1jcVNlcnZpY2UuZ2V0WG1sRGF0YSh1cmwpLnN1YnNjcmliZShcbiAgICAgIGRhdGEgPT4gdGhpcy5yZWFkWE1MZmlsZShkYXRhKSxcbiAgICAgIGVycm9yID0+IGFsZXJ0KGVycm9yKSxcbiAgICAgICgpID0+IGNvbnNvbGUubG9nKFwiRmluaXNoZWQgbG9hZGluZyB0aGUgcXVlc3Rpb24gYmFua1wiKVxuICAgICk7XG4gIH1cblxuICAvL2Z1bmN0aW9uIHRvIGdldCBhIG5ldyBxdWVzdGlvbiBcbiAgZ2V0UXVlc3Rpb24oaWQpe1xuICAgIHRoaXMuY3VycmVudF9pZCA9IGlkO1xuICAgIHRoaXMucGF0dGVybi5wdXNoKGlkKTtcbiAgICB0aGlzLnF1ZXN0aW9uID0gdGhpcy5xdWVzdGlvbl9iYW5rW3RoaXMuY3VycmVudF9pZC0xXTtcbiAgICB0aGlzLnF1ZXN0aW9uLmlkID0gdGhpcy5jdXJyZW50X2lkO1xuICAgIGlmICh0aGlzLnF1ZXN0aW9uLmhhc011bHRpQW5zd2Vycyl7XG4gICAgICB0aGlzLnF1ZXN0aW9uLnR5cGUgPSBcImNoZWNrYm94XCJcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5xdWVzdGlvbi50eXBlID0gXCJyYWRpb1wiXG4gICAgfVxuICAgIHRoaXMuY2FuR29QcmV2aW91cyA9IHRoaXMuY2FuR29OZXh0ID0gZmFsc2U7XG4gICAgaWYodGhpcy5jdXJyZW50X2lkPjEpIHRoaXMuY2FuR29QcmV2aW91cyA9IHRydWU7ICAgIFxuICAgIGlmKHRoaXMuY3VycmVudF9pZDx0aGlzLnF1ZXN0aW9uX2JhbmsubGVuZ3RoLTEpIHRoaXMuY2FuR29OZXh0ID0gdHJ1ZTtcbiAgICB0aGlzLnZpZXcubmdPbkluaXQoKTtcbiAgfVxuXG4gIC8vIGZ1bmN0aW9ucyB3aGljaCBsb2FkcyBxdWVzdGlvbnMgZnJvbSB4bWwgZmlsZSBhbmQgcmV0dXJuIGEganNvbiBhcnJheSBvZiBxdWVzdGlvbnNcbiAgcmVhZFhNTGZpbGUoZGF0YSl7XG4gICAgbGV0IGpzb25fcSA9IHRoaXMubWNxU2VydmljZS5jb252ZXJ0WG1sVG9Kc29uKGRhdGEpO1xuICAgIHRoaXMuc2V0dGluZ3MgPSB0aGlzLm1jcVNlcnZpY2UuZ2V0WG1sU2V0dGluZ3MoZGF0YSk7XG4gICAgdGhpcy5oZWFkZXIudGltZXIgPSB7dGltZXJBdmFpbGFibGU6IGZhbHNlLCB0aW1lckxlbmd0aDowfTtcbiAgICBpZiAoanNvbl9xLmxlbmd0aD4wKXtcbiAgICAgIHRoaXMucXVlc3Rpb25fYmFuayA9IGpzb25fcTtcbiAgICAgIGlmICh0aGlzLnNldHRpbmdzICYmIHRoaXMuc2V0dGluZ3MudGltZSl7XG4gICAgICAgIHRoaXMuaGVhZGVyLnRpbWVyID0ge3RpbWVyQXZhaWxhYmxlOiB0cnVlLCB0aW1lckxlbmd0aDp0aGlzLnNldHRpbmdzLnRpbWUqNjB9O1xuICAgICAgfVxuICAgICAgdGhpcy5oZWFkZXIuc3RhcnRUaW1lcigpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnF1ZXN0aW9uX2JhbmsgPSBbXTtcbiAgICB9XG4gICAgbGV0IGxlbmd0aCA9IE1hdGgubWluKDEwLHRoaXMucXVlc3Rpb25fYmFuay5sZW5ndGgpO1xuICAgIHRoaXMucXVlc3Rpb25fYmFua19sZW5ndGhfYXJyYXkgPSBBcnJheS5mcm9tKEFycmF5KGxlbmd0aCkua2V5cygpKTtcbiAgICB0aGlzLmdldFF1ZXN0aW9uKHRoaXMuY3VycmVudF9pZCk7XG4gIH1cblxuICAvL25hdmlnYXRlIHRvIG5leHQgcXVlc3Rpb25cbiAgZG9OZXh0UXVlc3Rpb24oKXsgXG4gICAgaWYoIXRoaXMuc2hvd1Jlc3VsdCAmJiB0aGlzLmN1cnJlbnRfaWQ8dGhpcy5xdWVzdGlvbl9iYW5rLmxlbmd0aCl7XG4gICAgICB0aGlzLmdldFF1ZXN0aW9uKHRoaXMuY3VycmVudF9pZCsxKTtcbiAgICB9XG4gIH1cblxuICAvL25hdmlnYXRlIHRvIHByZXZpb3VzIHF1ZXN0aW9uXG4gIGRvUHJldlF1ZXN0aW9uKCl7XG4gICAgaWYoIXRoaXMuc2hvd1Jlc3VsdCAmJiB0aGlzLmN1cnJlbnRfaWQ+MSl7XG4gICAgICB0aGlzLmdldFF1ZXN0aW9uKHRoaXMuY3VycmVudF9pZC0xKTtcbiAgICB9XG4gIH1cblxuICBoZWFkZXJDYWxsQmFjayhkYXRhKXtcbiAgICB0aGlzLmdldFF1ZXN0aW9uKGRhdGEpO1xuICB9XG5cbiAgdmlld0NhbGxCYWNrKGRhdGEpe1xuICAgIGlmIChkYXRhPT1cInN1Ym1pdFwiKXtcbiAgICAgIGxldCBjb3JyZWN0ID0gdHJ1ZTtcblxuICAgICAgbGV0IHUgPSB0aGlzLnF1ZXN0aW9uLnVzZXJBbnN3ZXI7XG4gICAgICBsZXQgYSA9IHRoaXMucXVlc3Rpb24uYW5zd2VycztcblxuICAgICAgaWYgKHUubGVuZ3RoICE9IGEubGVuZ3RoKSBjb3JyZWN0ID0gZmFsc2U7XG4gICAgICBlbHNlIHtcbiAgICAgICAgbGV0IGZvdW5kID0gMDtcbiAgICAgICAgZm9yKGxldCBpPTA7aTx1Lmxlbmd0aDtpKyspe1xuICAgICAgICAgIGZvcihsZXQgaj0wO2o8YS5sZW5ndGg7aisrKXtcbiAgICAgICAgICAgIGlmICh1W2ldID09IGFbal0pe1xuICAgICAgICAgICAgICBmb3VuZCsrO1xuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGZvdW5kICE9IGEubGVuZ3RoKSBjb3JyZWN0ID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIHRoaXMucXVlc3Rpb24uY29ycmVjdCA9IGNvcnJlY3Q7XG5cbiAgICAgIGlmICh0aGlzLmN1cnJlbnRfaWQgPT0gdGhpcy5xdWVzdGlvbl9iYW5rLmxlbmd0aClcbiAgICAgICAgdGhpcy5wcm9jZXNzUmVzdWx0KClcbiAgICAgIGVsc2VcbiAgICAgICAgdGhpcy5kb05leHRRdWVzdGlvbigpO1xuICAgIH1cblxuICB9XG5cbiAgcHJvY2Vzc1Jlc3VsdCgpe1xuICAgIHRoaXMuaGVhZGVyLnN0b3BUaW1lcigpO1xuXG4gICAgbGV0IGNvcnJlY3RzID0gMDtcbiAgICB0aGlzLnF1ZXN0aW9uX2JhbmsuZm9yRWFjaCgoZSk9PntcbiAgICAgIGlmIChlLmNvcnJlY3QpIGNvcnJlY3RzKys7XG4gICAgfSk7XG5cbiAgICBsZXQgY19ncmFkZSA9IHRoaXMuZ3JhZGUoY29ycmVjdHMsIHRoaXMucXVlc3Rpb25fYmFuay5sZW5ndGgsIHRoaXMuc2V0dGluZ3MubWF4Z3JhZGUpO1xuICAgIGxldCBpc1Bhc3NlZCA9IGNfZ3JhZGUgPj0gdGhpcy5zZXR0aW5ncy5wYXNzZ3JhZGU7IFxuXG4gICAgdGhpcy5yZXN1bHRzUGFnZS5kYXRhID0ge1xuICAgICAgICAgICAgbWFya3MgICAgICAgOiBjX2dyYWRlLCBcbiAgICAgICAgICAgIG1heF9tYXJrICAgIDogdGhpcy5zZXR0aW5ncy5tYXhncmFkZSxcbiAgICAgICAgICAgIG91dG9mICAgICAgIDogY29ycmVjdHMrXCIvXCIrdGhpcy5xdWVzdGlvbl9iYW5rLmxlbmd0aCwgXG4gICAgICAgICAgICBwZXJjZW50YWdlICA6IHRoaXMuZ3JhZGVQZXJjZW50YWdlKGNvcnJlY3RzLCB0aGlzLnF1ZXN0aW9uX2JhbmsubGVuZ3RoKSwgXG4gICAgICAgICAgICB0cmllcyAgICAgICA6IHRoaXMucXVlc3Rpb25BdHRlbXB0cywgXG4gICAgICAgICAgICBpc1Bhc3NlZCAgICA6IGlzUGFzc2VkLCBcbiAgICAgICAgICAgIGZlZWRiYWNrICAgIDogXCLgtpTgtrYg4La04La74LeT4Laa4LeK4LeC4Lar4La64LeZ4Lax4LeKIFwiKyghaXNQYXNzZWQ/XCLgtoVcIjpcIlwiKStcIuC3g+C2uOC2reC3iiDgt4Dgt5Mg4LaH4LatXCIgfTtcblxuICAgIHRoaXMuc2hvd1Jlc3VsdCA9IHRydWU7XG4gIH1cbiAgZ3JhZGUoYSxjLG0pe1xuICAgIHJldHVybiBNYXRoLnJvdW5kKGEqbS9jKTtcbiAgfVxuICBncmFkZVBlcmNlbnRhZ2UoYSxtKXtcbiAgICByZXR1cm4gTWF0aC5yb3VuZChhKjEwMC9tKS50b1N0cmluZygpICsgXCIlXCI7XG4gIH1cblxuICByZXN1bHRDYWxsQmFjayhkYXRhKXtcbiAgICB0aGlzLnNob3dSZXN1bHQgPSBmYWxzZTtcbiAgICBpZiAoZGF0YSA9PSBcInJldHJ5XCIpe1xuICAgICAgdGhpcy5zdGFydFF1aXooKTtcbiAgICB9IGVsc2Uge1xuXG4gICAgfVxuICB9IFxufVxuIl19
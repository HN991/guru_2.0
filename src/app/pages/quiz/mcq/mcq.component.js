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
var mcq_service_1 = require("./services/mcq.service");
var db_service_1 = require("../../../services/db.service");
var MCQComponent = (function () {
    function MCQComponent(sanitizer, mcqService, db) {
        this.sanitizer = sanitizer;
        this.mcqService = mcqService;
        this.db = db;
        this.current_id = 1;
        this.options = [];
        this.isExplained = false;
        this.data = {};
        this.callBack = new core_1.EventEmitter();
        this.safeDefaultStyle = this.sanitizer.bypassSecurityTrustStyle('');
        this.safePickStyle = this.sanitizer.bypassSecurityTrustStyle('background-color:#344273;');
        this.safeCorrectStyle = this.sanitizer.bypassSecurityTrustStyle('background-color:green;');
        this.safeWrongStyle = this.sanitizer.bypassSecurityTrustStyle('background-color:red;');
    }
    MCQComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.data.path = "assets/data/" + this.data.chapterid + "_" + this.data.unitid + "_" + this.data.lessonid + "/";
        this.db.getLessonById(this.data.chapterid, this.data.unitid, this.data.lessonid).then(function (lesson) {
            _this.data.lesson = lesson;
            _this.loadQuestionBank(_this.data.path + _this.data.lesson.exam[0].data.url);
        });
    };
    MCQComponent.prototype.doNextQuestion = function () {
        if (this.current_id < this.question_bank.length) {
            this.getQuestion(this.current_id + 1);
        }
    };
    MCQComponent.prototype.doPrevQuestion = function () {
        if (this.current_id > 1) {
            this.getQuestion(this.current_id - 1);
        }
    };
    MCQComponent.prototype.doShowAnswer = function () {
        if (this.question.userAnswer.length > 0) {
            this.question.userAnswer.sort();
            if (this.question.userAnswer.join('') === this.question.answers.join('')) {
            }
            else {
            }
            this.question.isAnswered = true;
        }
        else {
            alert("Please select an answer");
        }
    };
    MCQComponent.prototype.doExplanation = function () {
        this.isExplained = !this.isExplained;
    };
    MCQComponent.prototype.doChange = function (event) {
        var target = event.target;
        var checkedIndex = parseInt(target.value);
        if (this.q_type == "checkbox") {
            if (target.checked) {
                this.question.userAnswer.push(checkedIndex);
            }
            else {
                var index = this.question.userAnswer.indexOf(checkedIndex);
                if (index > -1) {
                    this.question.userAnswer.splice(index, 1);
                }
            }
        }
        else {
            this.question.userAnswer = [checkedIndex];
        }
    };
    MCQComponent.prototype.getQuestion = function (id) {
        this.current_id = id;
        this.question = this.question_bank[this.current_id - 1];
        this.options = this.question.options;
        if (this.question.hasMultiAnswers) {
            this.q_type = "checkbox";
        }
        else {
            this.q_type = "radio";
        }
        this.isExplained = false;
    };
    MCQComponent.prototype.startComponent = function (data) {
        var json_q = this.mcqService.convertXmlToJson(data);
        if (json_q.length > 0) {
            this.question_bank = json_q;
        }
        else {
            this.question_bank = [];
        }
        this.getQuestion(this.current_id);
    };
    MCQComponent.prototype.loadQuestionBank = function (url) {
        var _this = this;
        this.mcqService.getXmlData(url).subscribe(function (data) { return _this.startComponent(data); }, function (error) { return alert(error); }, function () { return console.log("Finished loading the question bank"); });
    };
    return MCQComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], MCQComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], MCQComponent.prototype, "callBack", void 0);
MCQComponent = __decorate([
    core_1.Component({
        selector: 'mcq-window',
        templateUrl: './mcq.component.html',
        styleUrls: ['./mcq.component.scss'],
        providers: [mcq_service_1.MCQService]
    }),
    __metadata("design:paramtypes", [platform_browser_1.DomSanitizer, mcq_service_1.MCQService, db_service_1.DB])
], MCQComponent);
exports.MCQComponent = MCQComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNxLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIm1jcS5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FBaUY7QUFDakYsOERBQXlEO0FBQ3pELHNEQUFvRDtBQUNwRCwyREFBOEQ7QUFROUQsSUFBYSxZQUFZO0lBdUJ2QixzQkFBb0IsU0FBdUIsRUFBVSxVQUFxQixFQUFVLEVBQUs7UUFBckUsY0FBUyxHQUFULFNBQVMsQ0FBYztRQUFVLGVBQVUsR0FBVixVQUFVLENBQVc7UUFBVSxPQUFFLEdBQUYsRUFBRSxDQUFHO1FBakJ6RixlQUFVLEdBQUcsQ0FBQyxDQUFDO1FBRWYsWUFBTyxHQUFDLEVBQUUsQ0FBQztRQVVYLGdCQUFXLEdBQUcsS0FBSyxDQUFDO1FBRVgsU0FBSSxHQUFPLEVBQUUsQ0FBQztRQUNiLGFBQVEsR0FBd0IsSUFBSSxtQkFBWSxFQUFFLENBQUM7UUFHM0QsSUFBSSxDQUFDLGdCQUFnQixHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsd0JBQXdCLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDcEUsSUFBSSxDQUFDLGFBQWEsR0FBRyxJQUFJLENBQUMsU0FBUyxDQUFDLHdCQUF3QixDQUFDLDJCQUEyQixDQUFDLENBQUM7UUFDMUYsSUFBSSxDQUFDLGdCQUFnQixHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsd0JBQXdCLENBQUMseUJBQXlCLENBQUMsQ0FBQztRQUMzRixJQUFJLENBQUMsY0FBYyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsd0JBQXdCLENBQUMsdUJBQXVCLENBQUMsQ0FBQztJQUN6RixDQUFDO0lBQ0QsK0JBQVEsR0FBUjtRQUFBLGlCQVNDO1FBUkMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLEdBQUcsY0FBYyxHQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxHQUFDLEdBQUcsR0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBQyxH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QWdCLEdBQWhCLFVBQWlCLEdBQVU7UUFBM0IsaUJBT0M7UUFMQyxJQUFJLENBQUMsVUFBVSxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxTQUFTLENBQ3ZDLFVBQUEsSUFBSSxJQUFJLE9BQUEsS0FBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsRUFBekIsQ0FBeUIsRUFDakMsVUFBQSxLQUFLLElBQUksT0FBQSxLQUFLLENBQUMsS0FBSyxDQUFDLEVBQVosQ0FBWSxFQUNyQixjQUFNLE9BQUEsT0FBTyxDQUFDLEdBQUcsQ0FBQyxvQ0FBb0MsQ0FBQyxFQUFqRCxDQUFpRCxDQUN4RCxDQUFDO0lBQ0osQ0FBQztJQUNILG1CQUFDO0FBQUQsQ0FBQyxBQWhJRCxJQWdJQztBQTVHVTtJQUFSLFlBQUssRUFBRTs7MENBQWU7QUFDYjtJQUFULGFBQU0sRUFBRTs4QkFBVSxtQkFBWTs4Q0FBOEI7QUFyQmxELFlBQVk7SUFOeEIsZ0JBQVMsQ0FBQztRQUNULFFBQVEsRUFBRSxZQUFZO1FBQ3RCLFdBQVcsRUFBRSxzQkFBc0I7UUFDbkMsU0FBUyxFQUFFLENBQUMsc0JBQXNCLENBQUM7UUFDbkMsU0FBUyxFQUFFLENBQUMsd0JBQVUsQ0FBQztLQUN4QixDQUFDO3FDQXdCK0IsK0JBQVksRUFBcUIsd0JBQVUsRUFBYSxlQUFFO0dBdkI5RSxZQUFZLENBZ0l4QjtBQWhJWSxvQ0FBWSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbXBvbmVudCwgSW5wdXQsIE91dHB1dCwgTmdNb2R1bGUsIEV2ZW50RW1pdHRlciB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgRG9tU2FuaXRpemVyIH0gZnJvbSAnQGFuZ3VsYXIvcGxhdGZvcm0tYnJvd3Nlcic7XG5pbXBvcnQgeyBNQ1FTZXJ2aWNlIH0gZnJvbSAnLi9zZXJ2aWNlcy9tY3Euc2VydmljZSc7XG5pbXBvcnQgeyBEQiB9ICAgICAgICAgICAgIGZyb20gJy4uLy4uLy4uL3NlcnZpY2VzL2RiLnNlcnZpY2UnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdtY3Etd2luZG93JyxcbiAgdGVtcGxhdGVVcmw6ICcuL21jcS5jb21wb25lbnQuaHRtbCcsXG4gIHN0eWxlVXJsczogWycuL21jcS5jb21wb25lbnQuc2NzcyddLFxuICBwcm92aWRlcnM6IFtNQ1FTZXJ2aWNlXVxufSlcbmV4cG9ydCBjbGFzcyBNQ1FDb21wb25lbnR7XG4gIHF1ZXN0aW9uX2Jhbms7XG4gIC8qXG4gICoqKioqY3VycmVudCBxdWVzdGlvbiBpbmZvKioqKlxuICAqL1xuXG4gIGN1cnJlbnRfaWQgPSAxOy8vaW50ZWdlclxuICBxdWVzdGlvbjtcbiAgb3B0aW9ucz1bXTtcbiAgcV90eXBlO1xuICAvKlxuICAqKioqKiogU2hvdyBBbnN3ZXIgKioqKlxuICAqL1xuICBzYWZlRGVmYXVsdFN0eWxlOyAvL2NzcyBmb3IgZGVmYXVsdCBhbnN3ZXJcbiAgc2FmZVBpY2tTdHlsZTsgLy8gY3NzIHByb3Blcnkgd2hlbiBhbnN3ZXIgaXMgcGlja2VkXG4gIHNhZmVDb3JyZWN0U3R5bGU7IC8vY3NzIHByb3BlcnR5IGZvciBjb3JyZWN0IGFuc3dlclxuICBzYWZlV3JvbmdTdHlsZTsgLy9jc3MgcHJvcGVydHkgZm9yIHdyb25nIGFuc3dlclxuXG4gIGlzRXhwbGFpbmVkID0gZmFsc2U7XG5cbiAgQElucHV0KCkgZGF0YTphbnkgPSB7fTtcbiAgQE91dHB1dCgpIGNhbGxCYWNrOkV2ZW50RW1pdHRlcjxPYmplY3Q+ID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgc2FuaXRpemVyOiBEb21TYW5pdGl6ZXIsIHByaXZhdGUgbWNxU2VydmljZTpNQ1FTZXJ2aWNlLCBwcml2YXRlIGRiOkRCKXtcbiAgICB0aGlzLnNhZmVEZWZhdWx0U3R5bGUgPSB0aGlzLnNhbml0aXplci5ieXBhc3NTZWN1cml0eVRydXN0U3R5bGUoJycpO1xuICAgIHRoaXMuc2FmZVBpY2tTdHlsZSA9IHRoaXMuc2FuaXRpemVyLmJ5cGFzc1NlY3VyaXR5VHJ1c3RTdHlsZSgnYmFja2dyb3VuZC1jb2xvcjojMzQ0MjczOycpO1xuICAgIHRoaXMuc2FmZUNvcnJlY3RTdHlsZSA9IHRoaXMuc2FuaXRpemVyLmJ5cGFzc1NlY3VyaXR5VHJ1c3RTdHlsZSgnYmFja2dyb3VuZC1jb2xvcjpncmVlbjsnKTtcbiAgICB0aGlzLnNhZmVXcm9uZ1N0eWxlID0gdGhpcy5zYW5pdGl6ZXIuYnlwYXNzU2VjdXJpdHlUcnVzdFN0eWxlKCdiYWNrZ3JvdW5kLWNvbG9yOnJlZDsnKTtcbiAgfVxuICBuZ09uSW5pdCgpIHtcbiAgICB0aGlzLmRhdGEucGF0aCA9IFwiYXNzZXRzL2RhdGEvXCIrdGhpcy5kYXRhLmNoYXB0ZXJpZCtcIl9cIit0aGlzLmRhdGEudW5pdGlkK1wiX1wiK3RoaXMuZGF0YS5sZXNzb25pZCtcIi9cIjtcbiAgICB0aGlzLmRiLmdldExlc3NvbkJ5SWQodGhpcy5kYXRhLmNoYXB0ZXJpZCx0aGlzLmRhdGEudW5pdGlkLHRoaXMuZGF0YS5sZXNzb25pZCkudGhlbihsZXNzb24gPT4ge1xuICAgICAgdGhpcy5kYXRhLmxlc3NvbiA9IGxlc3NvbjtcbiAgICAgIC8vbG9hZCB0aGUgcXVlc3Rpb24gYmFua1xuICAgICAgdGhpcy5sb2FkUXVlc3Rpb25CYW5rKHRoaXMuZGF0YS5wYXRoICsgdGhpcy5kYXRhLmxlc3Nvbi5leGFtWzBdLmRhdGEudXJsKTtcbiAgICB9KTtcblxuICAgIC8vc2hvdyBsb2FkaW5nIGFuaW1hdGlvbiBoZXJlIHdoaWxlIHF1ZXN0aW9uIGJhbmsgaXMgbG9hZGluZ1xuICB9XG5cbiAgLypcbiAgKioqKiBjbGljayBoYW5kbGVycyAqKipcbiAgKi9cbiAgLy9uYXZpZ2F0ZSB0byBuZXh0IHF1ZXN0aW9uXG4gIGRvTmV4dFF1ZXN0aW9uKCl7XG4gICAgaWYodGhpcy5jdXJyZW50X2lkPHRoaXMucXVlc3Rpb25fYmFuay5sZW5ndGgpe1xuICAgICAgdGhpcy5nZXRRdWVzdGlvbih0aGlzLmN1cnJlbnRfaWQrMSk7XG4gICAgfVxuXG4gIH1cblxuICAvL25hdmlnYXRlIHRvIHByZXZpb3VzIHF1ZXN0aW9uXG4gIGRvUHJldlF1ZXN0aW9uKCl7XG4gICAgaWYodGhpcy5jdXJyZW50X2lkPjEpe1xuICAgICAgdGhpcy5nZXRRdWVzdGlvbih0aGlzLmN1cnJlbnRfaWQtMSk7XG4gICAgfVxuXG4gIH1cblxuICAvL3Nob3cgYW5zd2VyXG4gIGRvU2hvd0Fuc3dlcigpe1xuICAgIGlmKHRoaXMucXVlc3Rpb24udXNlckFuc3dlci5sZW5ndGg+MCl7XG4gICAgICB0aGlzLnF1ZXN0aW9uLnVzZXJBbnN3ZXIuc29ydCgpO1xuICAgICAgaWYodGhpcy5xdWVzdGlvbi51c2VyQW5zd2VyLmpvaW4oJycpID09PSB0aGlzLnF1ZXN0aW9uLmFuc3dlcnMuam9pbignJykpe1xuICAgICAgICAvL2FsZXJ0KFwiQ29ycmVjdCBBbnN3ZXJcIik7XG4gICAgICB9ZWxzZXtcbiAgICAgICAgLy9hbGVydChcIldyb25nIEFuc3dlclwiKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucXVlc3Rpb24uaXNBbnN3ZXJlZCA9IHRydWU7XG5cbiAgICB9ZWxzZXtcbiAgICAgIGFsZXJ0KFwiUGxlYXNlIHNlbGVjdCBhbiBhbnN3ZXJcIik7XG4gICAgfVxuICB9XG4gIC8vc2hvdyBleHBsYW5hdGlvblxuICBkb0V4cGxhbmF0aW9uKCl7XG4gICAgdGhpcy5pc0V4cGxhaW5lZCA9ICF0aGlzLmlzRXhwbGFpbmVkIDtcbiAgfVxuICAvL3NlbGVjdCB1bnNlY3QgYW5zd2Vyc1xuICBkb0NoYW5nZShldmVudCl7XG4gICAgbGV0IHRhcmdldCA9IGV2ZW50LnRhcmdldDtcbiAgICBsZXQgY2hlY2tlZEluZGV4ID0gcGFyc2VJbnQodGFyZ2V0LnZhbHVlKTtcbiAgICBpZih0aGlzLnFfdHlwZT09XCJjaGVja2JveFwiKXtcbiAgICAgIGlmKHRhcmdldC5jaGVja2VkKXtcbiAgICAgICAgdGhpcy5xdWVzdGlvbi51c2VyQW5zd2VyLnB1c2goY2hlY2tlZEluZGV4KTtcbiAgICAgIH1lbHNle1xuICAgICAgICBsZXQgaW5kZXggPSB0aGlzLnF1ZXN0aW9uLnVzZXJBbnN3ZXIuaW5kZXhPZihjaGVja2VkSW5kZXgpO1xuICAgICAgICBpZihpbmRleD4tMSl7XG4gICAgICAgICAgdGhpcy5xdWVzdGlvbi51c2VyQW5zd2VyLnNwbGljZShpbmRleCwxKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1lbHNle1xuICAgICAgdGhpcy5xdWVzdGlvbi51c2VyQW5zd2VyID0gW2NoZWNrZWRJbmRleF07XG4gICAgfVxuICB9XG5cbiAgLy9mdW5jdGlvbiB0byBnZXQgYSBuZXcgcXVlc3Rpb25cbiAgZ2V0UXVlc3Rpb24oaWQpe1xuICAgIHRoaXMuY3VycmVudF9pZCA9IGlkO1xuICAgIHRoaXMucXVlc3Rpb24gPSB0aGlzLnF1ZXN0aW9uX2JhbmtbdGhpcy5jdXJyZW50X2lkLTFdO1xuICAgIHRoaXMub3B0aW9ucyA9IHRoaXMucXVlc3Rpb24ub3B0aW9ucztcbiAgICBpZih0aGlzLnF1ZXN0aW9uLmhhc011bHRpQW5zd2Vycyl7XG4gICAgICB0aGlzLnFfdHlwZSA9IFwiY2hlY2tib3hcIlxuICAgIH1lbHNle1xuICAgICAgdGhpcy5xX3R5cGUgPSBcInJhZGlvXCJcbiAgICB9XG4gICAgdGhpcy5pc0V4cGxhaW5lZCA9IGZhbHNlO1xuICB9XG5cbiAgLy8gZnVuY3Rpb25zIHdoaWNoIGxvYWRzIHF1ZXN0aW9ucyBmcm9tIHhtbCBmaWxlIGFuZCByZXR1cm4gYSBqc29uIGFycmF5IG9mIHF1ZXN0aW9uc1xuICBzdGFydENvbXBvbmVudChkYXRhKXtcbiAgICBsZXQganNvbl9xID0gdGhpcy5tY3FTZXJ2aWNlLmNvbnZlcnRYbWxUb0pzb24oZGF0YSk7XG4gICAgaWYoanNvbl9xLmxlbmd0aD4wKXtcbiAgICAgIHRoaXMucXVlc3Rpb25fYmFuayA9IGpzb25fcTtcbiAgICB9ZWxzZXtcbiAgICAgIHRoaXMucXVlc3Rpb25fYmFuayA9IFtdO1xuICAgIH1cbiAgICB0aGlzLmdldFF1ZXN0aW9uKHRoaXMuY3VycmVudF9pZCk7XG4gIH1cbiAgXG4gIGxvYWRRdWVzdGlvbkJhbmsodXJsOnN0cmluZyl7XG4gICAgLy9yZWFsIGRhdGFcbiAgICB0aGlzLm1jcVNlcnZpY2UuZ2V0WG1sRGF0YSh1cmwpLnN1YnNjcmliZShcbiAgICAgIGRhdGEgPT4gdGhpcy5zdGFydENvbXBvbmVudChkYXRhKSxcbiAgICAgIGVycm9yID0+IGFsZXJ0KGVycm9yKSxcbiAgICAgICgpID0+IGNvbnNvbGUubG9nKFwiRmluaXNoZWQgbG9hZGluZyB0aGUgcXVlc3Rpb24gYmFua1wiKVxuICAgICk7XG4gIH1cbn1cbiJdfQ==
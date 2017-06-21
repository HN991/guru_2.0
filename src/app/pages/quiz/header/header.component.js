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
var QuizHeaderComponent = (function () {
    function QuizHeaderComponent() {
        this.callBack = new core_1.EventEmitter();
        this.timer = { timerAvailable: false, timerLength: 0 };
        this._timer = 0;
        this.timerCurrent = 0;
        this.time = "";
    }
    QuizHeaderComponent.prototype.ngOnInit = function () {
    };
    QuizHeaderComponent.prototype.ngAfterViewInit = function () {
    };
    QuizHeaderComponent.prototype.ngOnDestroy = function () {
        this.stopTimer();
    };
    QuizHeaderComponent.prototype.stopTimer = function () {
        clearInterval(this._timer);
    };
    QuizHeaderComponent.prototype.startTimer = function () {
        var _this = this;
        if (this.timer.timerAvailable) {
            this._timer = setInterval(function () { _this.tick(); }, 1000);
        }
        this.tick();
    };
    QuizHeaderComponent.prototype.tick = function () {
        this.timerCurrent++;
        var t = this.timer.timerLength - this.timerCurrent;
        var h = Math.floor(t / 3600);
        var m = Math.floor(t / 60);
        var s = t - ((h * 3600) + (m * 60));
        this.time = (h > 0 ? this.pad(h) + ":" : "") + this.pad(m) + ":" + this.pad(s);
        if (t == 0) {
            this.callBack.emit("timeout");
            clearInterval(this._timer);
        }
    };
    QuizHeaderComponent.prototype.pad = function (str) {
        return "00".substring(0, 2 - str.toString().length) + str.toString();
    };
    QuizHeaderComponent.prototype.showQuestion = function (data) {
        this.callBack.emit(data);
    };
    return QuizHeaderComponent;
}());
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], QuizHeaderComponent.prototype, "callBack", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], QuizHeaderComponent.prototype, "numbers", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], QuizHeaderComponent.prototype, "timer", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QuizHeaderComponent.prototype, "stopTimer", null);
__decorate([
    core_1.Input(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QuizHeaderComponent.prototype, "startTimer", null);
QuizHeaderComponent = __decorate([
    core_1.Component({
        selector: 'quiz-header',
        templateUrl: './header.component.html',
        styleUrls: ['./header.component.scss']
    }),
    __metadata("design:paramtypes", [])
], QuizHeaderComponent);
exports.QuizHeaderComponent = QuizHeaderComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGVhZGVyLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImhlYWRlci5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FDaUU7QUFPakUsSUFBYSxtQkFBbUI7SUFROUI7UUFQVSxhQUFRLEdBQXdCLElBQUksbUJBQVksRUFBRSxDQUFDO1FBRXBELFVBQUssR0FBRyxFQUFDLGNBQWMsRUFBRSxLQUFLLEVBQUUsV0FBVyxFQUFDLENBQUMsRUFBQyxDQUFDO1FBQ3hELFdBQU0sR0FBTyxDQUFDLENBQUM7UUFDZixpQkFBWSxHQUFHLENBQUMsQ0FBQztRQUNqQixTQUFJLEdBQUcsRUFBRSxDQUFDO0lBR1YsQ0FBQztJQUVELHNDQUFRLEdBQVI7SUFDQSxDQUFDO0lBRUQsNkNBQWUsR0FBZjtJQUNBLENBQUM7SUFFRCx5Q0FBVyxHQUFYO1FBQ0UsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDO0lBQ25CLENBQUM7SUFFUSx1Q0FBUyxHQUFUO1FBQ1AsYUFBYSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztJQUM3QixDQUFDO0lBQ1Esd0NBQVUsR0FBVjtRQUFULGlCQUtDO1FBSkMsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDO1lBQzlCLElBQUksQ0FBQyxNQUFNLEdBQUcsV0FBVyxDQUFDLGNBQUssS0FBSSxDQUFDLElBQUksRUFBRSxDQUFBLENBQUEsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDO1FBQ3JELENBQUM7UUFDRCxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUM7SUFDZCxDQUFDO0lBRUQsa0NBQUksR0FBSjtRQUNFLElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQztRQUNwQixJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDO1FBQ25ELElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxHQUFDLElBQUksQ0FBQyxDQUFDO1FBQzNCLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxHQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3pCLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFFaEMsSUFBSSxDQUFDLElBQUksR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLEdBQUcsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUUvRSxFQUFFLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNYLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1lBQzlCLGFBQWEsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDN0IsQ0FBQztJQUNILENBQUM7SUFJRCxpQ0FBRyxHQUFILFVBQUksR0FBRztRQUNMLE1BQU0sQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsR0FBRyxDQUFDLFFBQVEsRUFBRSxDQUFDLE1BQU0sQ0FBQyxHQUFHLEdBQUcsQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUN2RSxDQUFDO0lBRUQsMENBQVksR0FBWixVQUFhLElBQUk7UUFDZixJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUMzQixDQUFDO0lBRUgsMEJBQUM7QUFBRCxDQUFDLEFBeERELElBd0RDO0FBdkRXO0lBQVQsYUFBTSxFQUFFOzhCQUFVLG1CQUFZO3FEQUE4QjtBQUNwRDtJQUFSLFlBQUssRUFBRTs7b0RBQVM7QUFDUjtJQUFSLFlBQUssRUFBRTs7a0RBQWdEO0FBa0IvQztJQUFSLFlBQUssRUFBRTs7OztvREFFUDtBQUNRO0lBQVIsWUFBSyxFQUFFOzs7O3FEQUtQO0FBN0JVLG1CQUFtQjtJQUwvQixnQkFBUyxDQUFDO1FBQ1QsUUFBUSxFQUFFLGFBQWE7UUFDdkIsV0FBVyxFQUFFLHlCQUF5QjtRQUN0QyxTQUFTLEVBQUUsQ0FBQyx5QkFBeUIsQ0FBQztLQUN2QyxDQUFDOztHQUNXLG1CQUFtQixDQXdEL0I7QUF4RFksa0RBQW1CIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tcG9uZW50LCBJbnB1dCwgT3V0cHV0LCBFdmVudEVtaXR0ZXIsXG4gICAgICAgICBPbkluaXQsIEFmdGVyVmlld0luaXQsIE9uRGVzdHJveSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdxdWl6LWhlYWRlcicsXG4gIHRlbXBsYXRlVXJsOiAnLi9oZWFkZXIuY29tcG9uZW50Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9oZWFkZXIuY29tcG9uZW50LnNjc3MnXVxufSlcbmV4cG9ydCBjbGFzcyBRdWl6SGVhZGVyQ29tcG9uZW50IGltcGxlbWVudHMgT25Jbml0LCBBZnRlclZpZXdJbml0LCBPbkRlc3Ryb3kge1xuICBAT3V0cHV0KCkgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPE9iamVjdD4gPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG4gIEBJbnB1dCgpIG51bWJlcnM7XG4gIEBJbnB1dCgpIHRpbWVyID0ge3RpbWVyQXZhaWxhYmxlOiBmYWxzZSwgdGltZXJMZW5ndGg6MH07XG4gIF90aW1lcjphbnkgPSAwO1xuICB0aW1lckN1cnJlbnQgPSAwO1xuICB0aW1lID0gXCJcIjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgfVxuXG4gIG5nT25Jbml0KCkge1xuICB9XG5cbiAgbmdBZnRlclZpZXdJbml0KCkge1xuICB9XG5cbiAgbmdPbkRlc3Ryb3koKXtcbiAgICB0aGlzLnN0b3BUaW1lcigpO1xuICB9XG4gIFxuICBASW5wdXQoKSBzdG9wVGltZXIoKXtcbiAgICBjbGVhckludGVydmFsKHRoaXMuX3RpbWVyKTtcbiAgfVxuICBASW5wdXQoKSBzdGFydFRpbWVyKCl7XG4gICAgaWYgKHRoaXMudGltZXIudGltZXJBdmFpbGFibGUpIHtcbiAgICAgIHRoaXMuX3RpbWVyID0gc2V0SW50ZXJ2YWwoKCk9Pnt0aGlzLnRpY2soKX0sIDEwMDApO1xuICAgIH1cbiAgICB0aGlzLnRpY2soKTtcbiAgfVxuXG4gIHRpY2soKXtcbiAgICB0aGlzLnRpbWVyQ3VycmVudCsrO1xuICAgIGxldCB0ID0gdGhpcy50aW1lci50aW1lckxlbmd0aCAtIHRoaXMudGltZXJDdXJyZW50O1xuICAgIGxldCBoID0gTWF0aC5mbG9vcih0LzM2MDApO1xuICAgIGxldCBtID0gTWF0aC5mbG9vcih0LzYwKTtcbiAgICBsZXQgcyA9IHQgLSAoKGgqMzYwMCkgKyAobSo2MCkpO1xuICAgIFxuICAgIHRoaXMudGltZSA9IChoID4gMCA/IHRoaXMucGFkKGgpICsgXCI6XCIgOiBcIlwiKSArIHRoaXMucGFkKG0pICsgXCI6XCIgKyB0aGlzLnBhZChzKTtcblxuICAgIGlmICh0ID09IDApIHtcbiAgICAgIHRoaXMuY2FsbEJhY2suZW1pdChcInRpbWVvdXRcIik7XG4gICAgICBjbGVhckludGVydmFsKHRoaXMuX3RpbWVyKTsgIFxuICAgIH1cbiAgfVxuXG4gIFxuXG4gIHBhZChzdHIpe1xuICAgIHJldHVybiBcIjAwXCIuc3Vic3RyaW5nKDAsIDIgLSBzdHIudG9TdHJpbmcoKS5sZW5ndGgpICsgc3RyLnRvU3RyaW5nKCk7XG4gIH1cblxuICBzaG93UXVlc3Rpb24oZGF0YSl7XG4gICAgdGhpcy5jYWxsQmFjay5lbWl0KGRhdGEpO1xuICB9XG5cbn1cbiJdfQ==
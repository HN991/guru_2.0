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
var QuizViewComponent = (function () {
    function QuizViewComponent() {
        this.callBack = new core_1.EventEmitter();
    }
    QuizViewComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.pattern = [];
        if (this.question && this.question.userAnswer)
            this.question.userAnswer.forEach(function (element) {
                _this.options.toArray().forEach(function (elem) {
                    if (element.id == elem.value)
                        elem.checked = true;
                });
            });
    };
    QuizViewComponent.prototype.doChange = function (event) {
        var target = event.source;
        var checkedIndex = parseInt(target.value);
        if (this.question.type == "checkbox") {
            if (target.checked) {
                this.question.userAnswer.push(checkedIndex);
                this.pattern.push(checkedIndex);
            }
            else {
                var index = this.question.userAnswer.indexOf(checkedIndex);
                if (index > -1) {
                    this.question.userAnswer.splice(index, 1);
                }
            }
        }
        else {
            this.options.toArray().forEach(function (elem) { elem.checked = false; });
            target.checked = true;
            this.pattern.push(checkedIndex);
            this.question.userAnswer = [checkedIndex];
        }
    };
    QuizViewComponent.prototype.submitAnswer = function () {
        this.question.lock = true;
        this.question.pattern = this.pattern;
        this.callBack.emit("submit");
    };
    return QuizViewComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], QuizViewComponent.prototype, "question", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], QuizViewComponent.prototype, "callBack", void 0);
__decorate([
    core_1.ViewChildren('options'),
    __metadata("design:type", core_1.QueryList)
], QuizViewComponent.prototype, "options", void 0);
QuizViewComponent = __decorate([
    core_1.Component({
        selector: 'quiz-view',
        templateUrl: './view.component.html',
        styleUrls: ['./view.component.scss']
    }),
    __metadata("design:paramtypes", [])
], QuizViewComponent);
exports.QuizViewComponent = QuizViewComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJ2aWV3LmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUF3RztBQVF4RyxJQUFhLGlCQUFpQjtJQUs1QjtRQUhVLGFBQVEsR0FBd0IsSUFBSSxtQkFBWSxFQUFFLENBQUM7SUFHN0MsQ0FBQztJQUVqQixvQ0FBUSxHQUFSO1FBQUEsaUJBT0M7UUFOQyxJQUFJLENBQUMsT0FBTyxHQUFHLEVBQUUsQ0FBQztRQUNsQixFQUFFLENBQUMsQ0FBQyxJQUFJLENBQUMsUUFBUSxJQUFJLElBQUksQ0FBQyxRQUFRLENBQUMsVUFBVSxDQUFDO1lBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFVBQUMsT0FBTztnQkFDdEYsS0FBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsQ0FBQyxPQUFPLENBQUMsVUFBQyxJQUFRO29CQUN0QyxFQUFFLENBQUMsQ0FBQyxPQUFPLENBQUMsRUFBRSxJQUFJLElBQUksQ0FBQyxLQUFLLENBQUM7d0JBQUEsSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUE7Z0JBQ2xELENBQUMsQ0FBQyxDQUFDO1lBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDO0lBRUQsb0NBQVEsR0FBUixVQUFTLEtBQUs7UUFDWixJQUFJLE1BQU0sR0FBRyxLQUFLLENBQUMsTUFBTSxDQUFDO1FBQzFCLElBQUksWUFBWSxHQUFHLFFBQVEsQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDMUMsRUFBRSxDQUFBLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLElBQUUsVUFBVSxDQUFDLENBQUEsQ0FBQztZQUNqQyxFQUFFLENBQUEsQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLENBQUEsQ0FBQztnQkFDakIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxDQUFDO2dCQUM1QyxJQUFJLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQztZQUNsQyxDQUFDO1lBQUEsSUFBSSxDQUFBLENBQUM7Z0JBQ0osSUFBSSxLQUFLLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFlBQVksQ0FBQyxDQUFDO2dCQUMzRCxFQUFFLENBQUEsQ0FBQyxLQUFLLEdBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQSxDQUFDO29CQUNYLElBQUksQ0FBQyxRQUFRLENBQUMsVUFBVSxDQUFDLE1BQU0sQ0FBQyxLQUFLLEVBQUMsQ0FBQyxDQUFDLENBQUM7Z0JBQzNDLENBQUM7WUFDSCxDQUFDO1FBQ0gsQ0FBQztRQUFBLElBQUksQ0FBQSxDQUFDO1lBQ0osSUFBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsQ0FBQyxPQUFPLENBQUMsVUFBQyxJQUFRLElBQUksSUFBSSxDQUFDLE9BQU8sR0FBRyxLQUFLLENBQUEsQ0FBQSxDQUFDLENBQUMsQ0FBQztZQUNuRSxNQUFNLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztZQUN0QixJQUFJLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQztZQUNoQyxJQUFJLENBQUMsUUFBUSxDQUFDLFVBQVUsR0FBRyxDQUFDLFlBQVksQ0FBQyxDQUFDO1FBQzVDLENBQUM7SUFDSCxDQUFDO0lBRUQsd0NBQVksR0FBWjtRQUNFLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQztRQUMxQixJQUFJLENBQUMsUUFBUSxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDO1FBQ3JDLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO0lBQy9CLENBQUM7SUFFSCx3QkFBQztBQUFELENBQUMsQUEzQ0QsSUEyQ0M7QUExQ1U7SUFBUixZQUFLLEVBQUU7O21EQUFjO0FBQ1o7SUFBVCxhQUFNLEVBQUU7OEJBQVUsbUJBQVk7bURBQThCO0FBQ3BDO0lBQXhCLG1CQUFZLENBQUMsU0FBUyxDQUFDOzhCQUFVLGdCQUFTO2tEQUFtQjtBQUhuRCxpQkFBaUI7SUFMN0IsZ0JBQVMsQ0FBQztRQUNULFFBQVEsRUFBRSxXQUFXO1FBQ3JCLFdBQVcsRUFBRSx1QkFBdUI7UUFDcEMsU0FBUyxFQUFFLENBQUMsdUJBQXVCLENBQUM7S0FDckMsQ0FBQzs7R0FDVyxpQkFBaUIsQ0EyQzdCO0FBM0NZLDhDQUFpQiIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbXBvbmVudCwgT25Jbml0LCBJbnB1dCwgT3V0cHV0LCBFdmVudEVtaXR0ZXIsIFZpZXdDaGlsZHJlbiwgUXVlcnlMaXN0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQge01kQ2hlY2tib3hNb2R1bGV9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAncXVpei12aWV3JyxcbiAgdGVtcGxhdGVVcmw6ICcuL3ZpZXcuY29tcG9uZW50Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi92aWV3LmNvbXBvbmVudC5zY3NzJ11cbn0pXG5leHBvcnQgY2xhc3MgUXVpelZpZXdDb21wb25lbnQgaW1wbGVtZW50cyBPbkluaXQge1xuICBASW5wdXQoKSBxdWVzdGlvbjphbnk7XG4gIEBPdXRwdXQoKSBjYWxsQmFjazpFdmVudEVtaXR0ZXI8T2JqZWN0PiA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcbiAgQFZpZXdDaGlsZHJlbignb3B0aW9ucycpIG9wdGlvbnM6IFF1ZXJ5TGlzdDxNZENoZWNrYm94TW9kdWxlPjtcbiAgcGF0dGVybjpBcnJheTxOdW1iZXI+O1xuICBjb25zdHJ1Y3RvcigpIHsgfVxuXG4gIG5nT25Jbml0KCkge1xuICAgIHRoaXMucGF0dGVybiA9IFtdO1xuICAgIGlmICh0aGlzLnF1ZXN0aW9uICYmIHRoaXMucXVlc3Rpb24udXNlckFuc3dlcikgdGhpcy5xdWVzdGlvbi51c2VyQW5zd2VyLmZvckVhY2goKGVsZW1lbnQpID0+IHtcbiAgICAgIHRoaXMub3B0aW9ucy50b0FycmF5KCkuZm9yRWFjaCgoZWxlbTphbnkpPT57XG4gICAgICAgIGlmIChlbGVtZW50LmlkID09IGVsZW0udmFsdWUpZWxlbS5jaGVja2VkID0gdHJ1ZVxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBkb0NoYW5nZShldmVudCl7XG4gICAgbGV0IHRhcmdldCA9IGV2ZW50LnNvdXJjZTtcbiAgICBsZXQgY2hlY2tlZEluZGV4ID0gcGFyc2VJbnQodGFyZ2V0LnZhbHVlKTtcbiAgICBpZih0aGlzLnF1ZXN0aW9uLnR5cGU9PVwiY2hlY2tib3hcIil7XG4gICAgICBpZih0YXJnZXQuY2hlY2tlZCl7XG4gICAgICAgIHRoaXMucXVlc3Rpb24udXNlckFuc3dlci5wdXNoKGNoZWNrZWRJbmRleCk7XG4gICAgICAgIHRoaXMucGF0dGVybi5wdXNoKGNoZWNrZWRJbmRleCk7ICAgIFxuICAgICAgfWVsc2V7XG4gICAgICAgIGxldCBpbmRleCA9IHRoaXMucXVlc3Rpb24udXNlckFuc3dlci5pbmRleE9mKGNoZWNrZWRJbmRleCk7XG4gICAgICAgIGlmKGluZGV4Pi0xKXtcbiAgICAgICAgICB0aGlzLnF1ZXN0aW9uLnVzZXJBbnN3ZXIuc3BsaWNlKGluZGV4LDEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfWVsc2V7XG4gICAgICB0aGlzLm9wdGlvbnMudG9BcnJheSgpLmZvckVhY2goKGVsZW06YW55KT0+e2VsZW0uY2hlY2tlZCA9IGZhbHNlfSk7XG4gICAgICB0YXJnZXQuY2hlY2tlZCA9IHRydWU7XG4gICAgICB0aGlzLnBhdHRlcm4ucHVzaChjaGVja2VkSW5kZXgpOyAgICBcbiAgICAgIHRoaXMucXVlc3Rpb24udXNlckFuc3dlciA9IFtjaGVja2VkSW5kZXhdO1xuICAgIH1cbiAgfVxuXG4gIHN1Ym1pdEFuc3dlcigpe1xuICAgIHRoaXMucXVlc3Rpb24ubG9jayA9IHRydWU7XG4gICAgdGhpcy5xdWVzdGlvbi5wYXR0ZXJuID0gdGhpcy5wYXR0ZXJuO1xuICAgIHRoaXMuY2FsbEJhY2suZW1pdChcInN1Ym1pdFwiKTtcbiAgfVxuXG59XG4iXX0=
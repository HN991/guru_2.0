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
var QuizResultComponent = (function () {
    function QuizResultComponent() {
        this.data = { marks: "0", max_mark: "0", outof: "0/0", percentage: "0", tries: "0",
            isPassed: false, feedback: "ඔබ පරීක්ෂණයෙන් අසමත් වී ඇත" };
        this.callBack = new core_1.EventEmitter();
        this.result = "";
    }
    QuizResultComponent.prototype.ngOnInit = function () {
    };
    QuizResultComponent.prototype.doRetry = function () {
        this.callBack.emit("retry");
    };
    QuizResultComponent.prototype.doOk = function () {
        this.callBack.emit("ok");
    };
    return QuizResultComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], QuizResultComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], QuizResultComponent.prototype, "callBack", void 0);
QuizResultComponent = __decorate([
    core_1.Component({
        selector: 'quiz-result',
        templateUrl: './result.component.html',
        styleUrls: ['./result.component.scss']
    }),
    __metadata("design:paramtypes", [])
], QuizResultComponent);
exports.QuizResultComponent = QuizResultComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVzdWx0LmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbInJlc3VsdC5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FBK0U7QUFPL0UsSUFBYSxtQkFBbUI7SUFNOUI7UUFMUyxTQUFJLEdBQU8sRUFBRSxLQUFLLEVBQUMsR0FBRyxFQUFFLFFBQVEsRUFBQyxHQUFHLEVBQUUsS0FBSyxFQUFDLEtBQUssRUFBRSxVQUFVLEVBQUMsR0FBRyxFQUFFLEtBQUssRUFBQyxHQUFHO1lBQ25FLFFBQVEsRUFBQyxLQUFLLEVBQUUsUUFBUSxFQUFDLDRCQUE0QixFQUFFLENBQUM7UUFDaEUsYUFBUSxHQUF3QixJQUFJLG1CQUFZLEVBQUUsQ0FBQztRQUM3RCxXQUFNLEdBQUMsRUFBRSxDQUFDO0lBRU0sQ0FBQztJQUVqQixzQ0FBUSxHQUFSO0lBQ0EsQ0FBQztJQUVELHFDQUFPLEdBQVA7UUFDRSxJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQztJQUM5QixDQUFDO0lBRUQsa0NBQUksR0FBSjtRQUNFLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQzNCLENBQUM7SUFFSCwwQkFBQztBQUFELENBQUMsQUFuQkQsSUFtQkM7QUFsQlU7SUFBUixZQUFLLEVBQUU7O2lEQUNrRTtBQUNoRTtJQUFULGFBQU0sRUFBRTs4QkFBVSxtQkFBWTtxREFBOEI7QUFIbEQsbUJBQW1CO0lBTC9CLGdCQUFTLENBQUM7UUFDVCxRQUFRLEVBQUUsYUFBYTtRQUN2QixXQUFXLEVBQUUseUJBQXlCO1FBQ3RDLFNBQVMsRUFBRSxDQUFDLHlCQUF5QixDQUFDO0tBQ3ZDLENBQUM7O0dBQ1csbUJBQW1CLENBbUIvQjtBQW5CWSxrREFBbUIiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21wb25lbnQsIE9uSW5pdCwgSW5wdXQsIE91dHB1dCwgRXZlbnRFbWl0dGVyIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ3F1aXotcmVzdWx0JyxcbiAgdGVtcGxhdGVVcmw6ICcuL3Jlc3VsdC5jb21wb25lbnQuaHRtbCcsXG4gIHN0eWxlVXJsczogWycuL3Jlc3VsdC5jb21wb25lbnQuc2NzcyddXG59KVxuZXhwb3J0IGNsYXNzIFF1aXpSZXN1bHRDb21wb25lbnQgaW1wbGVtZW50cyBPbkluaXQge1xuICBASW5wdXQoKSBkYXRhOmFueSA9IHsgbWFya3M6XCIwXCIsIG1heF9tYXJrOlwiMFwiLCBvdXRvZjpcIjAvMFwiLCBwZXJjZW50YWdlOlwiMFwiLCB0cmllczpcIjBcIiwgXG4gICAgICAgICAgICAgICAgICAgIGlzUGFzc2VkOmZhbHNlLCBmZWVkYmFjazpcIuC2lOC2tiDgtrTgtrvgt5Pgtprgt4rgt4Lgtqvgtrrgt5ngtrHgt4og4LaF4LeD4La44Lat4LeKIOC3gOC3kyDgtofgtq1cIiB9O1xuICBAT3V0cHV0KCkgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPE9iamVjdD4gPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG4gIHJlc3VsdD1cIlwiO1xuXG4gIGNvbnN0cnVjdG9yKCkgeyB9XG5cbiAgbmdPbkluaXQoKSB7XG4gIH1cblxuICBkb1JldHJ5KCl7XG4gICAgdGhpcy5jYWxsQmFjay5lbWl0KFwicmV0cnlcIik7XG4gIH1cblxuICBkb09rKCl7XG4gICAgdGhpcy5jYWxsQmFjay5lbWl0KFwib2tcIik7XG4gIH1cblxufVxuIl19
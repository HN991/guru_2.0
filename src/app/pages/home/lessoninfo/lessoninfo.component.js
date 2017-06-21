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
var db_service_1 = require("../../../services/db.service");
var LessoninfoComponent = (function () {
    function LessoninfoComponent(db) {
        this.db = db;
        this.callBack = new core_1.EventEmitter();
        this.index = 0;
    }
    LessoninfoComponent.prototype.ngOnInit = function () {
    };
    LessoninfoComponent.prototype.startLesson = function (id) {
        this.callBack.emit(["lesson", this.data.chapterid, this.data.id, id]);
    };
    LessoninfoComponent.prototype.startExam = function (id) {
        this.callBack.emit(["exam", this.data.chapterid, this.data.id, id]);
    };
    LessoninfoComponent.prototype.startTextBook = function (id) {
        this.callBack.emit(["textbook", this.data.chapterid, this.data.id, id]);
    };
    LessoninfoComponent.prototype.onExpanded = function (eve) {
    };
    return LessoninfoComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], LessoninfoComponent.prototype, "data", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], LessoninfoComponent.prototype, "selectedLessonId", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], LessoninfoComponent.prototype, "callBack", void 0);
LessoninfoComponent = __decorate([
    core_1.Component({
        selector: 'app-lessoninfo',
        templateUrl: './lessoninfo.component.html',
        styleUrls: ['./lessoninfo.component.scss']
    }),
    __metadata("design:paramtypes", [db_service_1.DB])
], LessoninfoComponent);
exports.LessoninfoComponent = LessoninfoComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGVzc29uaW5mby5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJsZXNzb25pbmZvLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUErRTtBQUUvRSwyREFBa0Q7QUFPbEQsSUFBYSxtQkFBbUI7SUFNOUIsNkJBQW9CLEVBQUs7UUFBTCxPQUFFLEdBQUYsRUFBRSxDQUFHO1FBSGYsYUFBUSxHQUFxQixJQUFJLG1CQUFZLEVBQUUsQ0FBQztRQUNsRCxVQUFLLEdBQVUsQ0FBQyxDQUFDO0lBR3pCLENBQUM7SUFFRCxzQ0FBUSxHQUFSO0lBQ0EsQ0FBQztJQUVELHlDQUFXLEdBQVgsVUFBWSxFQUFNO1FBQ2hCLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUMsUUFBUSxFQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDdkUsQ0FBQztJQUVELHVDQUFTLEdBQVQsVUFBVSxFQUFNO1FBQ2QsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsQ0FBQyxNQUFNLEVBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNyRSxDQUFDO0lBRUQsMkNBQWEsR0FBYixVQUFjLEVBQU07UUFDbEIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsQ0FBQyxVQUFVLEVBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUN6RSxDQUFDO0lBRUQsd0NBQVUsR0FBVixVQUFXLEdBQUc7SUFFZCxDQUFDO0lBQ0gsMEJBQUM7QUFBRCxDQUFDLEFBM0JELElBMkJDO0FBMUJVO0lBQVIsWUFBSyxFQUFFOztpREFBVTtBQUNUO0lBQVIsWUFBSyxFQUFFOzs2REFBc0I7QUFDcEI7SUFBVCxhQUFNLEVBQUU7OEJBQVUsbUJBQVk7cURBQTJCO0FBSC9DLG1CQUFtQjtJQUwvQixnQkFBUyxDQUFDO1FBQ1QsUUFBUSxFQUFFLGdCQUFnQjtRQUMxQixXQUFXLEVBQUUsNkJBQTZCO1FBQzFDLFNBQVMsRUFBRSxDQUFDLDZCQUE2QixDQUFDO0tBQzNDLENBQUM7cUNBT3VCLGVBQUU7R0FOZCxtQkFBbUIsQ0EyQi9CO0FBM0JZLGtEQUFtQiIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbXBvbmVudCwgT25Jbml0LCBJbnB1dCwgT3V0cHV0LCBFdmVudEVtaXR0ZXIgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEluZm9Db250ZW50Q29tcG9uZW50SW50ZXJmYWNlIH0gZnJvbSAnLi4vaW5mbyc7XG5pbXBvcnQgeyBEQiB9IGZyb20gJy4uLy4uLy4uL3NlcnZpY2VzL2RiLnNlcnZpY2UnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtbGVzc29uaW5mbycsXG4gIHRlbXBsYXRlVXJsOiAnLi9sZXNzb25pbmZvLmNvbXBvbmVudC5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vbGVzc29uaW5mby5jb21wb25lbnQuc2NzcyddXG59KVxuZXhwb3J0IGNsYXNzIExlc3NvbmluZm9Db21wb25lbnQgaW1wbGVtZW50cyBPbkluaXQsIEluZm9Db250ZW50Q29tcG9uZW50SW50ZXJmYWNlIHtcbiAgQElucHV0KCkgZGF0YTphbnk7XG4gIEBJbnB1dCgpIHNlbGVjdGVkTGVzc29uSWQ6YW55O1xuICBAT3V0cHV0KCkgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPGFueT4gPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG4gIHByaXZhdGUgaW5kZXg6TnVtYmVyID0gMDtcblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIGRiOkRCKSB7XG4gIH1cblxuICBuZ09uSW5pdCgpIHtcbiAgfVxuXG4gIHN0YXJ0TGVzc29uKGlkOmFueSl7XG4gICAgdGhpcy5jYWxsQmFjay5lbWl0KFtcImxlc3NvblwiLHRoaXMuZGF0YS5jaGFwdGVyaWQsIHRoaXMuZGF0YS5pZCwgaWRdKTtcbiAgfVxuXG4gIHN0YXJ0RXhhbShpZDphbnkpe1xuICAgIHRoaXMuY2FsbEJhY2suZW1pdChbXCJleGFtXCIsdGhpcy5kYXRhLmNoYXB0ZXJpZCwgdGhpcy5kYXRhLmlkLCBpZF0pO1xuICB9XG5cbiAgc3RhcnRUZXh0Qm9vayhpZDphbnkpe1xuICAgIHRoaXMuY2FsbEJhY2suZW1pdChbXCJ0ZXh0Ym9va1wiLHRoaXMuZGF0YS5jaGFwdGVyaWQsIHRoaXMuZGF0YS5pZCwgaWRdKTtcbiAgfVxuXG4gIG9uRXhwYW5kZWQoZXZlKXtcbiAgICAvL3RoaXMuc2VsZWN0ZWRMZXNzb25JZCA9IGV2ZS5pZDtcbiAgfVxufVxuIl19
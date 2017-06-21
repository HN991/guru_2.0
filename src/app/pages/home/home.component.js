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
var http_1 = require("@angular/http");
var db_service_1 = require("../../services/db.service");
var HomeComponent = (function () {
    function HomeComponent(http, db, _componentFactoryResolver) {
        this.http = http;
        this.db = db;
        this._componentFactoryResolver = _componentFactoryResolver;
        this.data = {};
        this.callBack = new core_1.EventEmitter();
        this.chapters = [];
        this.showUnitButtonsOnSideBar = false;
        this.chapterDetails = { objective: "",
            summary: "",
            units: {
                name: "",
                color: "",
                lessons: [{ name: "", color: "" }]
            }
        };
    }
    HomeComponent.prototype.ngAfterViewInit = function () {
        var _this = this;
        this.db.getAllChapters().then(function (response) {
            _this.chapters = response;
        });
    };
    return HomeComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], HomeComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], HomeComponent.prototype, "callBack", void 0);
HomeComponent = __decorate([
    core_1.Component({
        selector: 'app-home',
        templateUrl: 'home.component.html',
        styleUrls: ['./home.component.scss']
    }),
    __metadata("design:paramtypes", [http_1.Http, db_service_1.DB, core_1.ComponentFactoryResolver])
], HomeComponent);
exports.HomeComponent = HomeComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaG9tZS5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJob21lLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUFnSTtBQUdoSSxzQ0FBK0M7QUFDL0Msd0RBQTJEO0FBWTNELElBQWEsYUFBYTtJQWV4Qix1QkFBbUIsSUFBUyxFQUFVLEVBQUssRUFBVSx5QkFBbUQ7UUFBckYsU0FBSSxHQUFKLElBQUksQ0FBSztRQUFVLE9BQUUsR0FBRixFQUFFLENBQUc7UUFBVSw4QkFBeUIsR0FBekIseUJBQXlCLENBQTBCO1FBZC9GLFNBQUksR0FBTyxFQUFFLENBQUM7UUFDYixhQUFRLEdBQXdCLElBQUksbUJBQVksRUFBRSxDQUFDO1FBQzdELGFBQVEsR0FBTyxFQUFFLENBQUM7UUFFbEIsNkJBQXdCLEdBQU8sS0FBSyxDQUFDO1FBQ3JDLG1CQUFjLEdBQVEsRUFBRSxTQUFTLEVBQUMsRUFBRTtZQUNaLE9BQU8sRUFBQyxFQUFFO1lBQ1YsS0FBSyxFQUFDO2dCQUNKLElBQUksRUFBQyxFQUFFO2dCQUNQLEtBQUssRUFBQyxFQUFFO2dCQUNSLE9BQU8sRUFBQyxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsRUFBRSxLQUFLLEVBQUMsRUFBRSxFQUFDLENBQUM7YUFDOUI7U0FDRixDQUFDO0lBR3hCLENBQUM7SUFFRCx1Q0FBZSxHQUFmO1FBQUEsaUJBSUM7UUFIQyxJQUFJLENBQUMsRUFBRSxDQUFDLGNBQWMsRUFBRSxDQUFDLElBQUksQ0FBQyxVQUFBLFFBQVE7WUFDbEMsS0FBSSxDQUFDLFFBQVEsR0FBRyxRQUFRLENBQUM7UUFDN0IsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDO0lBa0RILG9CQUFDO0FBQUQsQ0FBQyxBQXhFRCxJQXdFQztBQXZFVTtJQUFSLFlBQUssRUFBRTs7MkNBQWU7QUFDYjtJQUFULGFBQU0sRUFBRTs4QkFBVSxtQkFBWTsrQ0FBOEI7QUFGbEQsYUFBYTtJQUx6QixnQkFBUyxDQUFDO1FBQ1QsUUFBUSxFQUFFLFVBQVU7UUFDcEIsV0FBVyxFQUFFLHFCQUFxQjtRQUNsQyxTQUFTLEVBQUUsQ0FBQyx1QkFBdUIsQ0FBQztLQUNyQyxDQUFDO3FDQWdCd0IsV0FBSSxFQUFhLGVBQUUsRUFBcUMsK0JBQXdCO0dBZjdGLGFBQWEsQ0F3RXpCO0FBeEVZLHNDQUFhIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tcG9uZW50LCBBZnRlclZpZXdJbml0LCBWaWV3Q2hpbGQsIElucHV0LCBPdXRwdXQsIENvbXBvbmVudEZhY3RvcnlSZXNvbHZlciwgRXZlbnRFbWl0dGVyIH0gICAgICBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgUGFnZURpcmVjdGl2ZSwgUGFnZUNvbXBvbmVudEludGVyZmFjZSwgUGFnZUl0ZW0gfSAgZnJvbSAnLi4vcGFnZXMnO1xyXG5cclxuaW1wb3J0IHsgSGVhZGVycywgSHR0cCB9ICBmcm9tICdAYW5ndWxhci9odHRwJztcclxuaW1wb3J0IHsgREIgfSAgICAgICAgICAgICBmcm9tICcuLi8uLi9zZXJ2aWNlcy9kYi5zZXJ2aWNlJztcclxuXHJcbmltcG9ydCB7IEluZm9Db250ZW50RGlyZWN0aXZlLCBJbmZvQ29udGVudENvbXBvbmVudEludGVyZmFjZSwgSW5mb0NvbnRlbnRJdGVtIH0gZnJvbSAnLi9pbmZvJztcclxuXHJcbmltcG9ydCB7IEluZm9Db21wb25lbnQgfSAgICAgICAgICBmcm9tICcuL2luZm8vaW5mby5jb21wb25lbnQnO1xyXG5pbXBvcnQgeyBMZXNzb25pbmZvQ29tcG9uZW50IH0gICAgZnJvbSAnLi9sZXNzb25pbmZvL2xlc3NvbmluZm8uY29tcG9uZW50JztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnYXBwLWhvbWUnLFxyXG4gIHRlbXBsYXRlVXJsOiAnaG9tZS5jb21wb25lbnQuaHRtbCcsXHJcbiAgc3R5bGVVcmxzOiBbJy4vaG9tZS5jb21wb25lbnQuc2NzcyddXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBIb21lQ29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCwgUGFnZUNvbXBvbmVudEludGVyZmFjZSB7XHJcbiAgQElucHV0KCkgZGF0YTphbnkgPSB7fTtcclxuICBAT3V0cHV0KCkgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPE9iamVjdD4gPSBuZXcgRXZlbnRFbWl0dGVyKCk7XHJcbiAgY2hhcHRlcnM6YW55ID0gW107IFxyXG4gIHNlbGVjdGVkQ2hhcHRlcklkOmFueTsgXHJcbiAgc2hvd1VuaXRCdXR0b25zT25TaWRlQmFyOmFueSA9IGZhbHNlOyBcclxuICBjaGFwdGVyRGV0YWlsczphbnkgPSAgeyBvYmplY3RpdmU6XCJcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICBzdW1tYXJ5OlwiXCIsIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHVuaXRzOntcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU6XCJcIiwgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjpcIlwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGVzc29uczpbe25hbWU6XCJcIiwgY29sb3I6XCJcIn1dXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9OyBcclxuICBcclxuICBjb25zdHJ1Y3RvcihwdWJsaWMgaHR0cDpIdHRwLCBwcml2YXRlIGRiOkRCLCBwcml2YXRlIF9jb21wb25lbnRGYWN0b3J5UmVzb2x2ZXI6IENvbXBvbmVudEZhY3RvcnlSZXNvbHZlcil7XHJcbiAgfVxyXG5cclxuICBuZ0FmdGVyVmlld0luaXQoKXtcclxuICAgIHRoaXMuZGIuZ2V0QWxsQ2hhcHRlcnMoKS50aGVuKHJlc3BvbnNlID0+IHtcclxuICAgICAgICB0aGlzLmNoYXB0ZXJzID0gcmVzcG9uc2U7XHJcbiAgICB9KTtcclxuICB9XHJcbi8qXHJcbiAgaGFuZGxlQ2FsbGJhY2tFdmVudChkYXRhOmFueSl7XHJcbiAgICBpZiAoZGF0YS5jYWxsID09IFwiY2hhcHRlclwiKXtcclxuICAgICAgdGhpcy5zZWxlY3RlZENoYXB0ZXJJZCA9IGRhdGEudmFsdWVzWzBdO1xyXG4gICAgICB0aGlzLmRiLmdldENoYXB0ZXJCeUlkKHRoaXMuc2VsZWN0ZWRDaGFwdGVySWQpLnRoZW4oKHJlc3BvbnNlOmFueSkgPT4ge1xyXG4gICAgICAgIGxldCBjaGFwdGVyVmlldyA9IHRoaXMubG9hZENvbXBvbmVudChuZXcgSW5mb0NvbnRlbnRJdGVtKEluZm9Db21wb25lbnQsIHJlc3BvbnNlKSk7XHJcbiAgICAgICAgY2hhcHRlclZpZXcuY2FsbEJhY2suc3Vic2NyaWJlKChkYXRhOk9iamVjdCk9PntcclxuICAgICAgICAgIHRoaXMuc2hvd1VuaXRCdXR0b25zT25TaWRlQmFyID0gdHJ1ZTtcclxuICAgICAgICAgIHRoaXMudW5pdFZpZXcoZGF0YSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH0pO1xyXG4gICAgfSBlbHNlIGlmIChkYXRhLmNhbGwgPT0gXCJ1bml0XCIpe1xyXG4gICAgICB0aGlzLnNlbGVjdGVkQ2hhcHRlcklkID0gZGF0YS52YWx1ZXNbMF07XHJcbiAgICAgIGxldCB1bml0SWQgPSBkYXRhLnZhbHVlc1sxXTtcclxuICAgICAgdGhpcy5kYi5nZXRVbml0QnlJZCh0aGlzLnNlbGVjdGVkQ2hhcHRlcklkLCB1bml0SWQpLnRoZW4oKHVuaXQ6YW55KT0+e1xyXG4gICAgICAgIHVuaXQuY2hhcHRlcmlkID0gdGhpcy5zZWxlY3RlZENoYXB0ZXJJZDtcclxuICAgICAgICB0aGlzLnVuaXRWaWV3KHVuaXQpO1xyXG4gICAgICB9KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHVuaXRWaWV3KGRhdGEpe1xyXG4gICAgICBkYXRhLnNlbGVjdGVkTGVzc29uSWQgPSBkYXRhLmxlc3NvbnNbMF0uaWQ7XHJcbiAgICAgIGxldCB1bml0VmlldyA9IHRoaXMubG9hZENvbXBvbmVudChuZXcgSW5mb0NvbnRlbnRJdGVtKExlc3NvbmluZm9Db21wb25lbnQsIGRhdGEpKTtcclxuICAgICAgdW5pdFZpZXcuY2FsbEJhY2suc3Vic2NyaWJlKChfZGF0YTpPYmplY3QpPT57XHJcbiAgICAgICAgbGV0IGNhbGwgPSBfZGF0YVswXTtcclxuICAgICAgICBsZXQgY2hhcHRlcmlkID0gX2RhdGFbMV07XHJcbiAgICAgICAgbGV0IHVuaXRpZCA9IF9kYXRhWzJdO1xyXG4gICAgICAgIGxldCBsZXNzb25pZCA9IF9kYXRhWzNdO1xyXG5cclxuICAgICAgICBpZiAoY2FsbCA9PSBcImxlc3NvblwiKXtcclxuICAgICAgICAgIHRoaXMuY2FsbEJhY2suZW1pdChbXCJ2aWV3XCIsIHtjaGFwdGVyaWQ6IGNoYXB0ZXJpZCwgdW5pdGlkOnVuaXRpZCwgbGVzc29uaWQ6bGVzc29uaWR9XSk7XHJcbiAgICAgICAgfSBlbHNlIGlmIChjYWxsID09IFwiZXhhbVwiKXtcclxuICAgICAgICAgIHRoaXMuY2FsbEJhY2suZW1pdChbXCJleGFtXCIsIHtjaGFwdGVyaWQ6IGNoYXB0ZXJpZCwgdW5pdGlkOnVuaXRpZCwgbGVzc29uaWQ6bGVzc29uaWR9XSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICB9XHJcblxyXG4gIEBWaWV3Q2hpbGQoSW5mb0NvbnRlbnREaXJlY3RpdmUpIENvbnRldG5Ib3N0OiBJbmZvQ29udGVudERpcmVjdGl2ZTtcclxuICBsb2FkQ29tcG9uZW50KGl0ZW06SW5mb0NvbnRlbnRJdGVtKSB7XHJcbiAgICBsZXQgY29tcG9uZW50RmFjdG9yeSA9IHRoaXMuX2NvbXBvbmVudEZhY3RvcnlSZXNvbHZlci5yZXNvbHZlQ29tcG9uZW50RmFjdG9yeShpdGVtLmNvbXBvbmVudCk7XHJcbiAgICBsZXQgdmlld0NvbnRhaW5lclJlZiA9IHRoaXMuQ29udGV0bkhvc3Qudmlld0NvbnRhaW5lclJlZjtcclxuICAgIHZpZXdDb250YWluZXJSZWYuY2xlYXIoKTtcclxuICAgIGxldCBjb21wb25lbnRSZWYgPSB2aWV3Q29udGFpbmVyUmVmLmNyZWF0ZUNvbXBvbmVudChjb21wb25lbnRGYWN0b3J5KTtcclxuICAgIGxldCByZWY6YW55ID0gKDxJbmZvQ29udGVudENvbXBvbmVudEludGVyZmFjZT5jb21wb25lbnRSZWYuaW5zdGFuY2UpO1xyXG4gICAgcmVmLmRhdGEgPSBpdGVtLmRhdGE7XHJcbiAgICByZXR1cm4gcmVmO1xyXG4gIH0qL1xyXG4gIFxyXG59Il19
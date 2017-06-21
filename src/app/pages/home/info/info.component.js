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
var InfoComponent = (function () {
    function InfoComponent(db) {
        this.db = db;
        this.callBack = new core_1.EventEmitter();
        this.poster = "";
    }
    InfoComponent.prototype.ngOnInit = function () {
        if (this.data.poster != undefined) {
            this.poster = "assets/data/" + this.data.id + "/" + this.data.poster;
        }
    };
    InfoComponent.prototype.showUnit = function (id) {
        var _this = this;
        this.db.getUnitById(this.data.id, id).then(function (unit) {
            unit.chapterid = _this.data.id;
            _this.callBack.emit(unit);
        });
    };
    return InfoComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], InfoComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], InfoComponent.prototype, "callBack", void 0);
InfoComponent = __decorate([
    core_1.Component({
        selector: 'app-home-info',
        templateUrl: './info.component.html',
        styleUrls: ['./info.component.scss']
    }),
    __metadata("design:paramtypes", [db_service_1.DB])
], InfoComponent);
exports.InfoComponent = InfoComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5mby5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJpbmZvLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUErRTtBQUMvRSwyREFBa0Q7QUFTbEQsSUFBYSxhQUFhO0lBS3hCLHVCQUFvQixFQUFLO1FBQUwsT0FBRSxHQUFGLEVBQUUsQ0FBRztRQUhmLGFBQVEsR0FBd0IsSUFBSSxtQkFBWSxFQUFFLENBQUM7UUFDN0QsV0FBTSxHQUFPLEVBQUUsQ0FBQztJQUVhLENBQUM7SUFFOUIsZ0NBQVEsR0FBUjtRQUNFLEVBQUUsQ0FBQyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxJQUFJLFNBQVMsQ0FBQyxDQUFBLENBQUM7WUFDakMsSUFBSSxDQUFDLE1BQU0sR0FBRyxjQUFjLEdBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLEdBQUMsR0FBRyxHQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDO1FBQ2pFLENBQUM7SUFDSCxDQUFDO0lBRUQsZ0NBQVEsR0FBUixVQUFTLEVBQU07UUFBZixpQkFLQztRQUpDLElBQUksQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDLElBQUksQ0FBQyxVQUFDLElBQVE7WUFDbEQsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQztZQUM5QixLQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUMzQixDQUFDLENBQUMsQ0FBQztJQUNMLENBQUM7SUFFSCxvQkFBQztBQUFELENBQUMsQUFwQkQsSUFvQkM7QUFuQlU7SUFBUixZQUFLLEVBQUU7OzJDQUFVO0FBQ1I7SUFBVCxhQUFNLEVBQUU7OEJBQVUsbUJBQVk7K0NBQThCO0FBRmxELGFBQWE7SUFMekIsZ0JBQVMsQ0FBQztRQUNULFFBQVEsRUFBRSxlQUFlO1FBQ3pCLFdBQVcsRUFBRSx1QkFBdUI7UUFDcEMsU0FBUyxFQUFFLENBQUMsdUJBQXVCLENBQUM7S0FDckMsQ0FBQztxQ0FNdUIsZUFBRTtHQUxkLGFBQWEsQ0FvQnpCO0FBcEJZLHNDQUFhIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tcG9uZW50LCBPbkluaXQsIElucHV0LCBPdXRwdXQsIEV2ZW50RW1pdHRlciB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgREIgfSBmcm9tICcuLi8uLi8uLi9zZXJ2aWNlcy9kYi5zZXJ2aWNlJztcblxuaW1wb3J0IHsgSW5mb0NvbnRlbnRDb21wb25lbnRJbnRlcmZhY2UgfSBmcm9tICcuLi9pbmZvJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLWhvbWUtaW5mbycsXG4gIHRlbXBsYXRlVXJsOiAnLi9pbmZvLmNvbXBvbmVudC5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vaW5mby5jb21wb25lbnQuc2NzcyddXG59KVxuZXhwb3J0IGNsYXNzIEluZm9Db21wb25lbnQgaW1wbGVtZW50cyBPbkluaXQsIEluZm9Db250ZW50Q29tcG9uZW50SW50ZXJmYWNlIHtcbiAgQElucHV0KCkgZGF0YTphbnk7XG4gIEBPdXRwdXQoKSBjYWxsQmFjazpFdmVudEVtaXR0ZXI8T2JqZWN0PiA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcbiAgcG9zdGVyOmFueSA9IFwiXCI7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBkYjpEQikgeyB9XG5cbiAgbmdPbkluaXQoKSB7XG4gICAgaWYgKHRoaXMuZGF0YS5wb3N0ZXIgIT0gdW5kZWZpbmVkKXtcbiAgICAgIHRoaXMucG9zdGVyID0gXCJhc3NldHMvZGF0YS9cIit0aGlzLmRhdGEuaWQrXCIvXCIrdGhpcy5kYXRhLnBvc3RlcjtcbiAgICB9XG4gIH1cblxuICBzaG93VW5pdChpZDphbnkpe1xuICAgIHRoaXMuZGIuZ2V0VW5pdEJ5SWQodGhpcy5kYXRhLmlkLCBpZCkudGhlbigodW5pdDphbnkpPT57XG4gICAgICB1bml0LmNoYXB0ZXJpZCA9IHRoaXMuZGF0YS5pZDtcbiAgICAgIHRoaXMuY2FsbEJhY2suZW1pdCh1bml0KTtcbiAgICB9KTtcbiAgfVxuXG59XG4iXX0=
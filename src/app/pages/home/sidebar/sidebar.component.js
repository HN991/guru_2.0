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
var SidebarComponent = (function () {
    function SidebarComponent(db) {
        this.db = db;
        this.appdata = "";
        this.chapters = false;
        this.showUnitButtons = false;
        this.callBack = new core_1.EventEmitter();
        this.selectedChapter = false;
        this.selectedUnit = false;
    }
    SidebarComponent.prototype.ngOnInit = function () { };
    SidebarComponent.prototype.unitClick = function (id) {
        var _this = this;
        this.db.getUnitById(this.selectedChapter.id, id).then(function (unit) {
            _this.selectedUnit = unit;
        });
        this.callBack.emit({ call: "unit", values: [this.selectedChapter.id, id] });
    };
    SidebarComponent.prototype.chapterClick = function (id) {
        var _this = this;
        this.selectedChapter = false;
        this.db.getChapterById(id).then(function (chapter) {
            _this.selectedChapter = chapter;
            _this.selectedUnit = false;
        });
        this.callBack.emit({ call: "chapter", values: [id] });
    };
    return SidebarComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], SidebarComponent.prototype, "appdata", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], SidebarComponent.prototype, "chapters", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], SidebarComponent.prototype, "showUnitButtons", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], SidebarComponent.prototype, "callBack", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], SidebarComponent.prototype, "selectedUnit", void 0);
SidebarComponent = __decorate([
    core_1.Component({
        selector: 'app-home-sidebar',
        templateUrl: './sidebar.component.html',
        styleUrls: ['./sidebar.component.scss']
    }),
    __metadata("design:paramtypes", [db_service_1.DB])
], SidebarComponent);
exports.SidebarComponent = SidebarComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2lkZWJhci5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJzaWRlYmFyLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUErRTtBQUMvRSwyREFBa0Q7QUFPbEQsSUFBYSxnQkFBZ0I7SUFRM0IsMEJBQW9CLEVBQUs7UUFBTCxPQUFFLEdBQUYsRUFBRSxDQUFHO1FBUGhCLFlBQU8sR0FBTyxFQUFFLENBQUM7UUFDakIsYUFBUSxHQUFPLEtBQUssQ0FBQztRQUNyQixvQkFBZSxHQUFPLEtBQUssQ0FBQztRQUMzQixhQUFRLEdBQXdCLElBQUksbUJBQVksRUFBRSxDQUFDO1FBQ3JELG9CQUFlLEdBQU8sS0FBSyxDQUFDO1FBQzNCLGlCQUFZLEdBQU8sS0FBSyxDQUFDO0lBR2xDLENBQUM7SUFFRCxtQ0FBUSxHQUFSLGNBQVksQ0FBQztJQUViLG9DQUFTLEdBQVQsVUFBVSxFQUFTO1FBQW5CLGlCQUtDO1FBSkMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLGVBQWUsQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDLFVBQUEsSUFBSTtZQUN4RCxLQUFJLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQztRQUMzQixDQUFDLENBQUMsQ0FBQztRQUNILElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLEVBQUMsSUFBSSxFQUFDLE1BQU0sRUFBRSxNQUFNLEVBQUMsQ0FBQyxJQUFJLENBQUMsZUFBZSxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsRUFBQyxDQUFDLENBQUM7SUFDMUUsQ0FBQztJQUVELHVDQUFZLEdBQVosVUFBYSxFQUFTO1FBQXRCLGlCQU9DO1FBTkMsSUFBSSxDQUFDLGVBQWUsR0FBRyxLQUFLLENBQUM7UUFDN0IsSUFBSSxDQUFDLEVBQUUsQ0FBQyxjQUFjLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDLFVBQUEsT0FBTztZQUNyQyxLQUFJLENBQUMsZUFBZSxHQUFHLE9BQU8sQ0FBQztZQUMvQixLQUFJLENBQUMsWUFBWSxHQUFHLEtBQUssQ0FBQztRQUM1QixDQUFDLENBQUMsQ0FBQztRQUNILElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLEVBQUMsSUFBSSxFQUFDLFNBQVMsRUFBRSxNQUFNLEVBQUMsQ0FBQyxFQUFFLENBQUMsRUFBQyxDQUFDLENBQUM7SUFDcEQsQ0FBQztJQUNILHVCQUFDO0FBQUQsQ0FBQyxBQTVCRCxJQTRCQztBQTNCVTtJQUFSLFlBQUssRUFBRTs7aURBQWtCO0FBQ2pCO0lBQVIsWUFBSyxFQUFFOztrREFBc0I7QUFDckI7SUFBUixZQUFLLEVBQUU7O3lEQUE2QjtBQUMzQjtJQUFULGFBQU0sRUFBRTs4QkFBVSxtQkFBWTtrREFBOEI7QUFFcEQ7SUFBUixZQUFLLEVBQUU7O3NEQUEwQjtBQU52QixnQkFBZ0I7SUFMNUIsZ0JBQVMsQ0FBQztRQUNULFFBQVEsRUFBRSxrQkFBa0I7UUFDNUIsV0FBVyxFQUFFLDBCQUEwQjtRQUN2QyxTQUFTLEVBQUUsQ0FBQywwQkFBMEIsQ0FBQztLQUN4QyxDQUFDO3FDQVN1QixlQUFFO0dBUmQsZ0JBQWdCLENBNEI1QjtBQTVCWSw0Q0FBZ0IiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21wb25lbnQsIE9uSW5pdCwgSW5wdXQsIE91dHB1dCwgRXZlbnRFbWl0dGVyIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBEQiB9IGZyb20gJy4uLy4uLy4uL3NlcnZpY2VzL2RiLnNlcnZpY2UnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtaG9tZS1zaWRlYmFyJyxcbiAgdGVtcGxhdGVVcmw6ICcuL3NpZGViYXIuY29tcG9uZW50Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9zaWRlYmFyLmNvbXBvbmVudC5zY3NzJ11cbn0pXG5leHBvcnQgY2xhc3MgU2lkZWJhckNvbXBvbmVudCBpbXBsZW1lbnRzIE9uSW5pdCB7XG4gIEBJbnB1dCgpIGFwcGRhdGE6YW55ID0gXCJcIjtcbiAgQElucHV0KCkgY2hhcHRlcnM6YW55ID0gZmFsc2U7XG4gIEBJbnB1dCgpIHNob3dVbml0QnV0dG9uczphbnkgPSBmYWxzZTtcbiAgQE91dHB1dCgpIGNhbGxCYWNrOkV2ZW50RW1pdHRlcjxPYmplY3Q+ID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuICBwcml2YXRlIHNlbGVjdGVkQ2hhcHRlcjphbnkgPSBmYWxzZTtcbiAgQElucHV0KCkgc2VsZWN0ZWRVbml0OmFueSA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgZGI6REIpIHtcbiAgfVxuXG4gIG5nT25Jbml0KCkge31cblxuICB1bml0Q2xpY2soaWQ6TnVtYmVyKXtcbiAgICB0aGlzLmRiLmdldFVuaXRCeUlkKHRoaXMuc2VsZWN0ZWRDaGFwdGVyLmlkLCBpZCkudGhlbih1bml0PT57XG4gICAgICB0aGlzLnNlbGVjdGVkVW5pdCA9IHVuaXQ7XG4gICAgfSk7XG4gICAgdGhpcy5jYWxsQmFjay5lbWl0KHtjYWxsOlwidW5pdFwiLCB2YWx1ZXM6W3RoaXMuc2VsZWN0ZWRDaGFwdGVyLmlkLCBpZF19KTtcbiAgfVxuXG4gIGNoYXB0ZXJDbGljayhpZDpOdW1iZXIpe1xuICAgIHRoaXMuc2VsZWN0ZWRDaGFwdGVyID0gZmFsc2U7XG4gICAgdGhpcy5kYi5nZXRDaGFwdGVyQnlJZChpZCkudGhlbihjaGFwdGVyPT57XG4gICAgICB0aGlzLnNlbGVjdGVkQ2hhcHRlciA9IGNoYXB0ZXI7XG4gICAgICB0aGlzLnNlbGVjdGVkVW5pdCA9IGZhbHNlO1xuICAgIH0pO1xuICAgIHRoaXMuY2FsbEJhY2suZW1pdCh7Y2FsbDpcImNoYXB0ZXJcIiwgdmFsdWVzOltpZF19KTtcbiAgfVxufVxuXG4iXX0=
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
var HeaderComponent = (function () {
    function HeaderComponent(zone) {
        this.zone = zone;
        this.callBack = new core_1.EventEmitter();
        this.showBack = false;
        window['header'] = this;
        this.data = { settings: { name: "", subname: "" } };
    }
    HeaderComponent.prototype.updateSettings = function (key, value) {
        this[key] = value;
    };
    HeaderComponent.prototype.home = function () {
        this.callBack.emit("home");
    };
    HeaderComponent.prototype.back = function () {
        this.callBack.emit("back");
    };
    HeaderComponent.prototype.bookmark = function () {
        this.callBack.emit("bookmark");
    };
    HeaderComponent.prototype.showAllBookmark = function () {
    };
    HeaderComponent.prototype.showMenu = function () {
        this.callBack.emit("menu");
    };
    HeaderComponent.prototype.menu_settings = function () {
        this.callBack.emit("menu_settings");
    };
    return HeaderComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], HeaderComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], HeaderComponent.prototype, "callBack", void 0);
HeaderComponent = __decorate([
    core_1.Component({
        selector: 'header-comp',
        templateUrl: './header.html',
        styleUrls: ['./header.scss']
    }),
    __metadata("design:paramtypes", [core_1.NgZone])
], HeaderComponent);
exports.HeaderComponent = HeaderComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGVhZGVyLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImhlYWRlci5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FBMkY7QUFRM0YsSUFBYSxlQUFlO0lBTTFCLHlCQUFvQixJQUFXO1FBQVgsU0FBSSxHQUFKLElBQUksQ0FBTztRQUhyQixhQUFRLEdBQXFCLElBQUksbUJBQVksRUFBRSxDQUFDO1FBRTFELGFBQVEsR0FBVyxLQUFLLENBQUM7UUFFdkIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLElBQUksQ0FBQztRQUN4QixJQUFJLENBQUMsSUFBSSxHQUFHLEVBQUMsUUFBUSxFQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsRUFBRSxPQUFPLEVBQUMsRUFBRSxFQUFDLEVBQUMsQ0FBQztJQUMvQyxDQUFDO0lBRUQsd0NBQWMsR0FBZCxVQUFlLEdBQUcsRUFBRSxLQUFLO1FBQ3ZCLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxLQUFLLENBQUM7SUFDcEIsQ0FBQztJQUVELDhCQUFJLEdBQUo7UUFDRSxJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztJQUM3QixDQUFDO0lBRUQsOEJBQUksR0FBSjtRQUNFLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO0lBQzdCLENBQUM7SUFFRCxrQ0FBUSxHQUFSO1FBQ0UsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUM7SUFDakMsQ0FBQztJQUVELHlDQUFlLEdBQWY7SUFFQSxDQUFDO0lBRUQsa0NBQVEsR0FBUjtRQUNFLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO0lBQzdCLENBQUM7SUFFRCx1Q0FBYSxHQUFiO1FBQ0UsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsZUFBZSxDQUFDLENBQUM7SUFDdEMsQ0FBQztJQUNILHNCQUFDO0FBQUQsQ0FBQyxBQXRDRCxJQXNDQztBQXBDVTtJQUFSLFlBQUssRUFBRTs7NkNBQVU7QUFDUjtJQUFULGFBQU0sRUFBRTs4QkFBVSxtQkFBWTtpREFBMkI7QUFIL0MsZUFBZTtJQUwzQixnQkFBUyxDQUFDO1FBQ1QsUUFBUSxFQUFFLGFBQWE7UUFDdkIsV0FBVyxFQUFFLGVBQWU7UUFDNUIsU0FBUyxFQUFFLENBQUMsZUFBZSxDQUFDO0tBQzdCLENBQUM7cUNBT3lCLGFBQU07R0FOcEIsZUFBZSxDQXNDM0I7QUF0Q1ksMENBQWUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBJbmplY3RhYmxlLCBDb21wb25lbnQsIElucHV0LCBPdXRwdXQsIEV2ZW50RW1pdHRlciwgTmdab25lIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBIZWFkZXJzLCBIdHRwIH0gZnJvbSAnQGFuZ3VsYXIvaHR0cCc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2hlYWRlci1jb21wJyxcbiAgdGVtcGxhdGVVcmw6ICcuL2hlYWRlci5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vaGVhZGVyLnNjc3MnXVxufSlcbmV4cG9ydCBjbGFzcyBIZWFkZXJDb21wb25lbnQge1xuXG4gIEBJbnB1dCgpIGRhdGE6YW55O1xuICBAT3V0cHV0KCkgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPGFueT4gPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG5cbiAgc2hvd0JhY2s6Qm9vbGVhbiA9IGZhbHNlO1xuICBjb25zdHJ1Y3Rvcihwcml2YXRlIHpvbmU6Tmdab25lKXtcbiAgICB3aW5kb3dbJ2hlYWRlciddID0gdGhpcztcbiAgICB0aGlzLmRhdGEgPSB7c2V0dGluZ3M6e25hbWU6XCJcIiwgc3VibmFtZTpcIlwifX07XG4gIH1cblxuICB1cGRhdGVTZXR0aW5ncyhrZXksIHZhbHVlKXtcbiAgICB0aGlzW2tleV0gPSB2YWx1ZTtcbiAgfVxuXG4gIGhvbWUoKXtcbiAgICB0aGlzLmNhbGxCYWNrLmVtaXQoXCJob21lXCIpO1xuICB9XG5cbiAgYmFjaygpe1xuICAgIHRoaXMuY2FsbEJhY2suZW1pdChcImJhY2tcIik7XG4gIH1cblxuICBib29rbWFyaygpe1xuICAgIHRoaXMuY2FsbEJhY2suZW1pdChcImJvb2ttYXJrXCIpO1xuICB9XG5cbiAgc2hvd0FsbEJvb2ttYXJrKCl7XG4gICAgXG4gIH1cblxuICBzaG93TWVudSgpe1xuICAgIHRoaXMuY2FsbEJhY2suZW1pdChcIm1lbnVcIik7XG4gIH1cblxuICBtZW51X3NldHRpbmdzKCl7XG4gICAgdGhpcy5jYWxsQmFjay5lbWl0KFwibWVudV9zZXR0aW5nc1wiKTtcbiAgfVxufVxuXG4vKlxuQEluamVjdGFibGUoKVxuZXhwb3J0IGNsYXNzIEhlYWRlckNvbXBvbmVudFNldHRpbmdzIHtcbiAgY29uc3RydWN0b3IocHJpdmF0ZSBodHRwOkh0dHApIHsgfVxuICB1cGRhdGVTZXR0aW5ncyhrZXksIHZhbHVlKXtcbiAgICB3aW5kb3dbJ2hlYWRlciddLnpvbmUucnVuKCgpID0+IHtcbiAgICAgIHdpbmRvd1snaGVhZGVyJ10udXBkYXRlU2V0dGluZ3Moa2V5LCB2YWx1ZSk7XG4gICAgfSk7XG4gIH1cbn0qLyJdfQ==
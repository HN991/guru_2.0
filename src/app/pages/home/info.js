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
var InfoContentDirective = (function () {
    function InfoContentDirective(viewContainerRef) {
        this.viewContainerRef = viewContainerRef;
    }
    return InfoContentDirective;
}());
InfoContentDirective = __decorate([
    core_1.Directive({
        selector: '[info-content-host]',
    }),
    __metadata("design:paramtypes", [core_1.ViewContainerRef])
], InfoContentDirective);
exports.InfoContentDirective = InfoContentDirective;
var InfoContentItem = (function () {
    function InfoContentItem(component, data) {
        this.component = component;
        this.data = data;
    }
    return InfoContentItem;
}());
exports.InfoContentItem = InfoContentItem;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5mby5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImluZm8udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FBMkY7QUFLM0YsSUFBYSxvQkFBb0I7SUFDL0IsOEJBQW1CLGdCQUFrQztRQUFsQyxxQkFBZ0IsR0FBaEIsZ0JBQWdCLENBQWtCO0lBQUksQ0FBQztJQUM1RCwyQkFBQztBQUFELENBQUMsQUFGRCxJQUVDO0FBRlksb0JBQW9CO0lBSGhDLGdCQUFTLENBQUM7UUFDVCxRQUFRLEVBQUUscUJBQXFCO0tBQ2hDLENBQUM7cUNBRXFDLHVCQUFnQjtHQUQxQyxvQkFBb0IsQ0FFaEM7QUFGWSxvREFBb0I7QUFTakM7SUFDRSx5QkFBbUIsU0FBb0IsRUFBUyxJQUFTO1FBQXRDLGNBQVMsR0FBVCxTQUFTLENBQVc7UUFBUyxTQUFJLEdBQUosSUFBSSxDQUFLO0lBQUcsQ0FBQztJQUMvRCxzQkFBQztBQUFELENBQUMsQUFGRCxJQUVDO0FBRlksMENBQWUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBEaXJlY3RpdmUsIFZpZXdDb250YWluZXJSZWYsIENvbXBvbmVudCwgVHlwZSwgRXZlbnRFbWl0dGVyIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcblxyXG5ARGlyZWN0aXZlKHtcclxuICBzZWxlY3RvcjogJ1tpbmZvLWNvbnRlbnQtaG9zdF0nLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgSW5mb0NvbnRlbnREaXJlY3RpdmUge1xyXG4gIGNvbnN0cnVjdG9yKHB1YmxpYyB2aWV3Q29udGFpbmVyUmVmOiBWaWV3Q29udGFpbmVyUmVmKSB7IH1cclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBJbmZvQ29udGVudENvbXBvbmVudEludGVyZmFjZSB7XHJcbiAgZGF0YTogYW55O1xyXG4gIGNhbGxCYWNrOkV2ZW50RW1pdHRlcjxPYmplY3Q+O1xyXG59XHJcblxyXG5leHBvcnQgY2xhc3MgSW5mb0NvbnRlbnRJdGVtIHtcclxuICBjb25zdHJ1Y3RvcihwdWJsaWMgY29tcG9uZW50OiBUeXBlPGFueT4sIHB1YmxpYyBkYXRhOiBhbnkpIHt9XHJcbn1cclxuIl19
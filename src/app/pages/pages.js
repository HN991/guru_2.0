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
var PageDirective = (function () {
    function PageDirective(viewContainerRef) {
        this.viewContainerRef = viewContainerRef;
    }
    return PageDirective;
}());
PageDirective = __decorate([
    core_1.Directive({
        selector: '[app-router-outlet]',
    }),
    __metadata("design:paramtypes", [core_1.ViewContainerRef])
], PageDirective);
exports.PageDirective = PageDirective;
var PageItem = (function () {
    function PageItem(component, data) {
        this.component = component;
        this.data = data;
    }
    return PageItem;
}());
exports.PageItem = PageItem;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFnZXMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJwYWdlcy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUEyRjtBQU0zRixJQUFhLGFBQWE7SUFDeEIsdUJBQW1CLGdCQUFrQztRQUFsQyxxQkFBZ0IsR0FBaEIsZ0JBQWdCLENBQWtCO0lBQUksQ0FBQztJQUM1RCxvQkFBQztBQUFELENBQUMsQUFGRCxJQUVDO0FBRlksYUFBYTtJQUp6QixnQkFBUyxDQUFDO1FBQ1QsUUFBUSxFQUFFLHFCQUFxQjtLQUNoQyxDQUFDO3FDQUdxQyx1QkFBZ0I7R0FEMUMsYUFBYSxDQUV6QjtBQUZZLHNDQUFhO0FBUzFCO0lBQ0Usa0JBQW1CLFNBQW9CLEVBQVMsSUFBUztRQUF0QyxjQUFTLEdBQVQsU0FBUyxDQUFXO1FBQVMsU0FBSSxHQUFKLElBQUksQ0FBSztJQUFHLENBQUM7SUFDL0QsZUFBQztBQUFELENBQUMsQUFGRCxJQUVDO0FBRlksNEJBQVEiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBEaXJlY3RpdmUsIFZpZXdDb250YWluZXJSZWYsIENvbXBvbmVudCwgVHlwZSwgRXZlbnRFbWl0dGVyIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcblxyXG5ARGlyZWN0aXZlKHtcclxuICBzZWxlY3RvcjogJ1thcHAtcm91dGVyLW91dGxldF0nLFxyXG59KVxyXG5cclxuZXhwb3J0IGNsYXNzIFBhZ2VEaXJlY3RpdmUge1xyXG4gIGNvbnN0cnVjdG9yKHB1YmxpYyB2aWV3Q29udGFpbmVyUmVmOiBWaWV3Q29udGFpbmVyUmVmKSB7IH1cclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBQYWdlQ29tcG9uZW50SW50ZXJmYWNlIHtcclxuICBkYXRhOiBhbnk7XHJcbiAgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPE9iamVjdD47XHJcbn1cclxuXHJcbmV4cG9ydCBjbGFzcyBQYWdlSXRlbSB7XHJcbiAgY29uc3RydWN0b3IocHVibGljIGNvbXBvbmVudDogVHlwZTxhbnk+LCBwdWJsaWMgZGF0YTogYW55KSB7fVxyXG59XHJcbiJdfQ==
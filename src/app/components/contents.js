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
var ContentDirective = (function () {
    function ContentDirective(viewContainerRef) {
        this.viewContainerRef = viewContainerRef;
    }
    return ContentDirective;
}());
ContentDirective = __decorate([
    core_1.Directive({
        selector: '[content-host]',
    }),
    __metadata("design:paramtypes", [core_1.ViewContainerRef])
], ContentDirective);
exports.ContentDirective = ContentDirective;
var ContentItem = (function () {
    function ContentItem(component, data) {
        this.component = component;
        this.data = data;
    }
    return ContentItem;
}());
exports.ContentItem = ContentItem;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29udGVudHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJjb250ZW50cy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUE2RTtBQUs3RSxJQUFhLGdCQUFnQjtJQUMzQiwwQkFBbUIsZ0JBQWtDO1FBQWxDLHFCQUFnQixHQUFoQixnQkFBZ0IsQ0FBa0I7SUFBSSxDQUFDO0lBQzVELHVCQUFDO0FBQUQsQ0FBQyxBQUZELElBRUM7QUFGWSxnQkFBZ0I7SUFINUIsZ0JBQVMsQ0FBQztRQUNULFFBQVEsRUFBRSxnQkFBZ0I7S0FDM0IsQ0FBQztxQ0FFcUMsdUJBQWdCO0dBRDFDLGdCQUFnQixDQUU1QjtBQUZZLDRDQUFnQjtBQVU3QjtJQUNFLHFCQUFtQixTQUFvQixFQUFTLElBQVM7UUFBdEMsY0FBUyxHQUFULFNBQVMsQ0FBVztRQUFTLFNBQUksR0FBSixJQUFJLENBQUs7SUFBRyxDQUFDO0lBQy9ELGtCQUFDO0FBQUQsQ0FBQyxBQUZELElBRUM7QUFGWSxrQ0FBVyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbXBvbmVudCwgVHlwZSwgRGlyZWN0aXZlLCBWaWV3Q29udGFpbmVyUmVmIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcblxyXG5ARGlyZWN0aXZlKHtcclxuICBzZWxlY3RvcjogJ1tjb250ZW50LWhvc3RdJyxcclxufSlcclxuZXhwb3J0IGNsYXNzIENvbnRlbnREaXJlY3RpdmUge1xyXG4gIGNvbnN0cnVjdG9yKHB1YmxpYyB2aWV3Q29udGFpbmVyUmVmOiBWaWV3Q29udGFpbmVyUmVmKSB7IH1cclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBDb250ZW50Q29tcG9uZW50SW50ZXJmYWNlIHtcclxuICBkYXRhOiBhbnk7XHJcblxyXG4gIC8vZ2V0Qm9va01hcmsoKTphbnk7XHJcbn1cclxuXHJcbmV4cG9ydCBjbGFzcyBDb250ZW50SXRlbSB7XHJcbiAgY29uc3RydWN0b3IocHVibGljIGNvbXBvbmVudDogVHlwZTxhbnk+LCBwdWJsaWMgZGF0YTogYW55KSB7fVxyXG59XHJcbiJdfQ==
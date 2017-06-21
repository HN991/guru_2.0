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
var material_1 = require("@angular/material");
var AddDialogComponent = (function () {
    function AddDialogComponent(dialogRef) {
        this.dialogRef = dialogRef;
        this.defaultValue = "";
    }
    AddDialogComponent.prototype.ngOnInit = function () {
    };
    return AddDialogComponent;
}());
AddDialogComponent = __decorate([
    core_1.Component({
        selector: 'bookmark-add-dialog',
        templateUrl: './add-dialog.component.html',
        styleUrls: ['./add-dialog.component.scss']
    }),
    __metadata("design:paramtypes", [material_1.MdDialogRef])
], AddDialogComponent);
exports.AddDialogComponent = AddDialogComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWRkLWRpYWxvZy5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJhZGQtZGlhbG9nLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUE2RDtBQUM3RCw4Q0FBeUU7QUFPekUsSUFBYSxrQkFBa0I7SUFHN0IsNEJBQW1CLFNBQTBDO1FBQTFDLGNBQVMsR0FBVCxTQUFTLENBQWlDO1FBRnRELGlCQUFZLEdBQVUsRUFBRSxDQUFDO0lBRWlDLENBQUM7SUFFbEUscUNBQVEsR0FBUjtJQUNBLENBQUM7SUFDSCx5QkFBQztBQUFELENBQUMsQUFQRCxJQU9DO0FBUFksa0JBQWtCO0lBTDlCLGdCQUFTLENBQUM7UUFDVCxRQUFRLEVBQUUscUJBQXFCO1FBQy9CLFdBQVcsRUFBRSw2QkFBNkI7UUFDMUMsU0FBUyxFQUFFLENBQUMsNkJBQTZCLENBQUM7S0FDM0MsQ0FBQztxQ0FJOEIsc0JBQVc7R0FIOUIsa0JBQWtCLENBTzlCO0FBUFksZ0RBQWtCIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tcG9uZW50LCBPbkluaXQsIFZpZXdDaGlsZCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgTWREaWFsb2csIE1kRGlhbG9nUmVmLCBNZElucHV0TW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdib29rbWFyay1hZGQtZGlhbG9nJyxcbiAgdGVtcGxhdGVVcmw6ICcuL2FkZC1kaWFsb2cuY29tcG9uZW50Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9hZGQtZGlhbG9nLmNvbXBvbmVudC5zY3NzJ11cbn0pXG5leHBvcnQgY2xhc3MgQWRkRGlhbG9nQ29tcG9uZW50IGltcGxlbWVudHMgT25Jbml0IHtcbiAgcHVibGljIGRlZmF1bHRWYWx1ZTpzdHJpbmcgPSBcIlwiO1xuICBcbiAgY29uc3RydWN0b3IocHVibGljIGRpYWxvZ1JlZjogTWREaWFsb2dSZWY8QWRkRGlhbG9nQ29tcG9uZW50PikgeyB9XG5cbiAgbmdPbkluaXQoKSB7XG4gIH1cbn1cbiJdfQ==
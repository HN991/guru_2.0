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
var pouchdbservice_service_1 = require("../../../services/pouchdbservice.service");
var material_1 = require("@angular/material");
var add_dialog_component_1 = require("./add-dialog/add-dialog.component");
var BookmarkService = (function () {
    function BookmarkService(userDB, dialog) {
        this.userDB = userDB;
        this.dialog = dialog;
        this.bookmarks = { data: [] };
    }
    BookmarkService.prototype.getAllBookMarks = function () {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.userDB.get("bookmarks").then(function (result) {
                resolve(result);
                _this.bookmarks = result;
            }, function (error) {
                console.error(error);
                resolve({ data: [] });
            });
        });
    };
    BookmarkService.prototype.appendBookMark = function (name, link) {
        var _this = this;
        this.getAllBookMarks().then(function (data) {
            data.data.push({ "name": name, "link": link });
            _this.userDB.put("bookmarks", data);
        });
    };
    BookmarkService.prototype.addBookMark = function (data, defaultName) {
        var _this = this;
        if (defaultName === void 0) { defaultName = ""; }
        var dialogRef = this.dialog.open(add_dialog_component_1.AddDialogComponent);
        dialogRef.componentInstance.defaultValue = defaultName;
        dialogRef.afterClosed().subscribe(function (name) {
            _this.appendBookMark(name, data);
        });
    };
    return BookmarkService;
}());
BookmarkService = __decorate([
    core_1.Injectable(),
    __metadata("design:paramtypes", [pouchdbservice_service_1.PouchDBService, material_1.MdDialog])
], BookmarkService);
exports.BookmarkService = BookmarkService;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYm9va21hcmsuc2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImJvb2ttYXJrLnNlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FBMkM7QUFDM0MsbUZBQWdGO0FBQ2hGLDhDQUEwRDtBQUMxRCwwRUFBdUU7QUFHdkUsSUFBYSxlQUFlO0lBRzFCLHlCQUFvQixNQUFxQixFQUFTLE1BQWdCO1FBQTlDLFdBQU0sR0FBTixNQUFNLENBQWU7UUFBUyxXQUFNLEdBQU4sTUFBTSxDQUFVO1FBRmxFLGNBQVMsR0FBRyxFQUFDLElBQUksRUFBQyxFQUFFLEVBQUMsQ0FBQztJQUVnRCxDQUFDO0lBRS9ELHlDQUFlLEdBQXZCO1FBQUEsaUJBVUM7UUFUQyxNQUFNLENBQUMsSUFBSSxPQUFPLENBQUMsVUFBQyxPQUFPLEVBQUUsTUFBTTtZQUNqQyxLQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQyxJQUFJLENBQUMsVUFBQyxNQUFNO2dCQUN2QyxPQUFPLENBQUMsTUFBTSxDQUFDLENBQUM7Z0JBQ2hCLEtBQUksQ0FBQyxTQUFTLEdBQUcsTUFBTSxDQUFDO1lBQzFCLENBQUMsRUFBRSxVQUFBLEtBQUs7Z0JBQ04sT0FBTyxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQztnQkFDckIsT0FBTyxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsRUFBQyxDQUFDLENBQUM7WUFDckIsQ0FBQyxDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztJQUNMLENBQUM7SUFFTyx3Q0FBYyxHQUF0QixVQUF1QixJQUFXLEVBQUUsSUFBUTtRQUE1QyxpQkFLQztRQUpDLElBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQyxJQUFJLENBQUUsVUFBQyxJQUFRO1lBQ3BDLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUMsTUFBTSxFQUFDLElBQUksRUFBRSxNQUFNLEVBQUMsSUFBSSxFQUFDLENBQUMsQ0FBQztZQUMzQyxLQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxXQUFXLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDckMsQ0FBQyxDQUFDLENBQUE7SUFDSixDQUFDO0lBRU0scUNBQVcsR0FBbEIsVUFBbUIsSUFBUSxFQUFFLFdBQWdCO1FBQTdDLGlCQU1DO1FBTjRCLDRCQUFBLEVBQUEsZ0JBQWdCO1FBQzNDLElBQUksU0FBUyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLHlDQUFrQixDQUFDLENBQUM7UUFDckQsU0FBUyxDQUFDLGlCQUFpQixDQUFDLFlBQVksR0FBRyxXQUFXLENBQUM7UUFDdkQsU0FBUyxDQUFDLFdBQVcsRUFBRSxDQUFDLFNBQVMsQ0FBQyxVQUFBLElBQUk7WUFDcEMsS0FBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDbEMsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDO0lBRUgsc0JBQUM7QUFBRCxDQUFDLEFBaENELElBZ0NDO0FBaENZLGVBQWU7SUFEM0IsaUJBQVUsRUFBRTtxQ0FJZ0IsdUNBQWMsRUFBaUIsbUJBQVE7R0FIdkQsZUFBZSxDQWdDM0I7QUFoQ1ksMENBQWUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBJbmplY3RhYmxlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBQb3VjaERCU2VydmljZSB9ICAgICAgIGZyb20gJy4uLy4uLy4uL3NlcnZpY2VzL3BvdWNoZGJzZXJ2aWNlLnNlcnZpY2UnO1xuaW1wb3J0IHsgTWREaWFsb2csIE1kRGlhbG9nUmVmIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwnO1xuaW1wb3J0IHsgQWRkRGlhbG9nQ29tcG9uZW50IH0gZnJvbSAnLi9hZGQtZGlhbG9nL2FkZC1kaWFsb2cuY29tcG9uZW50JztcblxuQEluamVjdGFibGUoKVxuZXhwb3J0IGNsYXNzIEJvb2ttYXJrU2VydmljZSB7XG4gIGJvb2ttYXJrcyA9IHtkYXRhOltdfTtcblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIHVzZXJEQjpQb3VjaERCU2VydmljZSwgcHVibGljIGRpYWxvZzogTWREaWFsb2cpIHsgfVxuXG4gIHByaXZhdGUgZ2V0QWxsQm9va01hcmtzKCl7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgIHRoaXMudXNlckRCLmdldChcImJvb2ttYXJrc1wiKS50aGVuKChyZXN1bHQpID0+IHtcbiAgICAgICAgcmVzb2x2ZShyZXN1bHQpO1xuICAgICAgICB0aGlzLmJvb2ttYXJrcyA9IHJlc3VsdDtcbiAgICAgIH0sIGVycm9yID0+IHtcbiAgICAgICAgY29uc29sZS5lcnJvcihlcnJvcik7XG4gICAgICAgIHJlc29sdmUoe2RhdGE6W119KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBlbmRCb29rTWFyayhuYW1lOnN0cmluZywgbGluazphbnkpe1xuICAgIHRoaXMuZ2V0QWxsQm9va01hcmtzKCkudGhlbiggKGRhdGE6YW55KSA9PiB7XG4gICAgICBkYXRhLmRhdGEucHVzaCh7XCJuYW1lXCI6bmFtZSwgXCJsaW5rXCI6bGlua30pO1xuICAgICAgdGhpcy51c2VyREIucHV0KFwiYm9va21hcmtzXCIsIGRhdGEpO1xuICAgIH0pXG4gIH1cblxuICBwdWJsaWMgYWRkQm9va01hcmsoZGF0YTphbnksIGRlZmF1bHROYW1lID0gXCJcIil7XG4gICAgbGV0IGRpYWxvZ1JlZiA9IHRoaXMuZGlhbG9nLm9wZW4oQWRkRGlhbG9nQ29tcG9uZW50KTtcbiAgICBkaWFsb2dSZWYuY29tcG9uZW50SW5zdGFuY2UuZGVmYXVsdFZhbHVlID0gZGVmYXVsdE5hbWU7XG4gICAgZGlhbG9nUmVmLmFmdGVyQ2xvc2VkKCkuc3Vic2NyaWJlKG5hbWUgPT4ge1xuICAgICAgdGhpcy5hcHBlbmRCb29rTWFyayhuYW1lLCBkYXRhKTtcbiAgICB9KTtcbiAgfVxuXG59Il19
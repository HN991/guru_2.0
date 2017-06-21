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
var DB = (function () {
    function DB(http) {
        this.http = http;
        this.data = false;
        this.getData();
    }
    DB.prototype.getData = function () {
        var _this = this;
        return new Promise(function (resolve, reject) {
            if (_this.data != false) {
                resolve(_this.data);
            }
            else {
                _this.http.get("assets/db.json?" + Date.now()).toPromise().then(function (response) {
                    _this.data = response.json();
                    resolve(_this.data);
                });
            }
        });
    };
    DB.prototype.getAllChapters = function () {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getData().then(function (data) {
                resolve(data.chapters);
            });
        });
    };
    DB.prototype.getChapterById = function (id) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getAllChapters().then(function (data) {
                data.forEach(function (element) {
                    if (Object(element).id == id)
                        resolve(element);
                });
            });
        });
    };
    DB.prototype.getAllUinits = function (chapterId) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getChapterById(chapterId).then(function (data) {
                resolve(data.units);
            });
        });
    };
    DB.prototype.getTextbook = function (chapterId) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getChapterById(chapterId).then(function (data) {
                resolve(data.textbook);
            });
        });
    };
    DB.prototype.getUnitById = function (chapterId, UnitId) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getAllUinits(chapterId).then(function (data) {
                data.forEach(function (element) {
                    if (Object(element).id == UnitId)
                        resolve(element);
                });
            });
        });
    };
    DB.prototype.getAllLessons = function (chapterId, UnitId) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getUnitById(chapterId, UnitId).then(function (data) {
                resolve(data.lessons);
            });
        });
    };
    DB.prototype.getLessonById = function (chapterId, UnitId, lessonId) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getAllLessons(chapterId, UnitId).then(function (data) {
                data.forEach(function (element) {
                    if (Object(element).id == lessonId)
                        resolve(element);
                });
            });
        });
    };
    DB.prototype.getTextBookById = function (chapterId, UnitId, lessonId) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _this.getLessonById(chapterId, UnitId, lessonId).then(function (data) {
                resolve(Object(data).textbook);
            });
        });
    };
    return DB;
}());
DB = __decorate([
    core_1.Injectable(),
    __metadata("design:paramtypes", [http_1.Http])
], DB);
exports.DB = DB;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGIuc2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImRiLnNlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FBeUM7QUFDekMsc0NBQThDO0FBRzlDLElBQWEsRUFBRTtJQUVYLFlBQW9CLElBQVM7UUFBVCxTQUFJLEdBQUosSUFBSSxDQUFLO1FBRDdCLFNBQUksR0FBTyxLQUFLLENBQUM7UUFFYixJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7SUFDbkIsQ0FBQztJQUVELG9CQUFPLEdBQVA7UUFBQSxpQkFZQztRQVhHLE1BQU0sQ0FBQyxJQUFJLE9BQU8sQ0FBQyxVQUFDLE9BQU8sRUFBRSxNQUFNO1lBRS9CLEVBQUUsQ0FBQyxDQUFDLEtBQUksQ0FBQyxJQUFJLElBQUksS0FBSyxDQUFDLENBQUMsQ0FBQztnQkFDckIsT0FBTyxDQUFDLEtBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztZQUN2QixDQUFDO1lBQUMsSUFBSSxDQUFDLENBQUM7Z0JBQ0osS0FBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsaUJBQWlCLEdBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsU0FBUyxFQUFFLENBQUMsSUFBSSxDQUFDLFVBQUEsUUFBUTtvQkFDakUsS0FBSSxDQUFDLElBQUksR0FBRyxRQUFRLENBQUMsSUFBSSxFQUFFLENBQUM7b0JBQzVCLE9BQU8sQ0FBQyxLQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7Z0JBQ3ZCLENBQUMsQ0FBQyxDQUFDO1lBQ1AsQ0FBQztRQUNMLENBQUMsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUVELDJCQUFjLEdBQWQ7UUFBQSxpQkFNQztRQUxHLE1BQU0sQ0FBQyxJQUFJLE9BQU8sQ0FBQyxVQUFDLE9BQU8sRUFBRSxNQUFNO1lBQy9CLEtBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQyxJQUFJLENBQUMsVUFBQyxJQUFRO2dCQUN6QixPQUFPLENBQUMsSUFBSSxDQUFDLFFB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Q0FBQzt3QkFBQyxPQUFPLENBQUMsT0FBTyxDQUFDLENBQUM7Z0JBQ3pELENBQUMsQ0FBQyxDQUFDO1lBQ1AsQ0FBQyxDQUFDLENBQUM7UUFDUCxDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFFRCw0QkFBZSxHQUFmLFVBQWdCLFNBQWEsRUFBRSxNQUFVLEVBQUUsUUFBWTtRQUF2RCxpQkFTQztRQVJHLE1BQU0sQ0FBQyxJQUFJLE9BQU8sQ0FBQyxVQUFDLE9BQU8sRUFBRSxNQUFNO1lBQy9CLEtBQUksQ0FBQyxhQUFhLENBQUMsU0FBUyxFQUFDLE1BQU0sRUFBQyxRQUFRLENBQUMsQ0FBQyxJQUFJLENBQUMsVUFBQyxJQUFRO2dCQUdwRCxPQUFPLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1lBRXZDLENBQUMsQ0FBQyxDQUFDO1FBQ1AsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRUwsU0FBQztBQUFELENBQUMsQUE3RkQsSUE2RkM7QUE3RlksRUFBRTtJQURkLGlCQUFVLEVBQUU7cUNBR2dCLFdBQUk7R0FGcEIsRUFBRSxDQTZGZDtBQTdGWSxnQkFBRSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7SW5qZWN0YWJsZX0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIjtcclxuaW1wb3J0IHsgSGVhZGVycywgSHR0cCB9IGZyb20gJ0Bhbmd1bGFyL2h0dHAnO1xyXG5cclxuQEluamVjdGFibGUoKVxyXG5leHBvcnQgY2xhc3MgREIge1xyXG4gICAgZGF0YTphbnkgPSBmYWxzZTtcclxuICAgIGNvbnN0cnVjdG9yKHByaXZhdGUgaHR0cDpIdHRwKSB7XHJcbiAgICAgICAgdGhpcy5nZXREYXRhKCk7XHJcbiAgICB9XHJcblxyXG4gICAgZ2V0RGF0YSgpe1xyXG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcbiAgICAgICAgICAgIC8vVGVtcCBEQiBtb2R1bGVcclxuICAgICAgICAgICAgaWYgKHRoaXMuZGF0YSAhPSBmYWxzZSkge1xyXG4gICAgICAgICAgICAgICAgcmVzb2x2ZSh0aGlzLmRhdGEpO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5odHRwLmdldChcImFzc2V0cy9kYi5qc29uP1wiK0RhdGUubm93KCkpLnRvUHJvbWlzZSgpLnRoZW4ocmVzcG9uc2UgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZGF0YSA9IHJlc3BvbnNlLmpzb24oKTtcclxuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKHRoaXMuZGF0YSk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBnZXRBbGxDaGFwdGVycygpe1xyXG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuZ2V0RGF0YSgpLnRoZW4oKGRhdGE6YW55KT0+e1xyXG4gICAgICAgICAgICAgICAgcmVzb2x2ZShkYXRhLmNoYXB0ZXJzKTtcclxuICAgICAgICAgICAgfSlcclxuICAgICAgICB9KTtcclxuICAgIH1cclxuICAgIFxyXG4gICAgZ2V0Q2hhcHRlckJ5SWQoaWQ6YW55KXtcclxuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLmdldEFsbENoYXB0ZXJzKCkudGhlbigoZGF0YTphbnkpPT57XHJcbiAgICAgICAgICAgICAgICBkYXRhLmZvckVhY2goKGVsZW1lbnQ6YW55KSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKE9iamVjdChlbGVtZW50KS5pZCA9PSBpZCkgcmVzb2x2ZShlbGVtZW50KTtcclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBnZXRBbGxVaW5pdHMoY2hhcHRlcklkOmFueSl7XHJcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5nZXRDaGFwdGVyQnlJZChjaGFwdGVySWQpLnRoZW4oKGRhdGE6YW55KT0+e1xyXG4gICAgICAgICAgICAgICAgcmVzb2x2ZShkYXRhLnVuaXRzKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIGdldFRleHRib29rKGNoYXB0ZXJJZDphbnkpe1xyXG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuZ2V0Q2hhcHRlckJ5SWQoY2hhcHRlcklkKS50aGVuKChkYXRhOmFueSk9PntcclxuICAgICAgICAgICAgICAgIHJlc29sdmUoZGF0YS50ZXh0Ym9vayk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBnZXRVbml0QnlJZChjaGFwdGVySWQ6YW55LCBVbml0SWQ6YW55KXtcclxuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLmdldEFsbFVpbml0cyhjaGFwdGVySWQpLnRoZW4oKGRhdGE6YW55KT0+e1xyXG4gICAgICAgICAgICAgICAgZGF0YS5mb3JFYWNoKChlbGVtZW50OmFueSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChPYmplY3QoZWxlbWVudCkuaWQgPT0gVW5pdElkKSByZXNvbHZlKGVsZW1lbnQpO1xyXG4gICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBnZXRBbGxMZXNzb25zKGNoYXB0ZXJJZDphbnksIFVuaXRJZDphbnkpe1xyXG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuZ2V0VW5pdEJ5SWQoY2hhcHRlcklkLCBVbml0SWQpLnRoZW4oKGRhdGE6YW55KT0+e1xyXG4gICAgICAgICAgICAgICAgcmVzb2x2ZShkYXRhLmxlc3NvbnMpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICBnZXRMZXNzb25CeUlkKGNoYXB0ZXJJZDphbnksIFVuaXRJZDphbnksIGxlc3NvbklkOmFueSl7XHJcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5nZXRBbGxMZXNzb25zKGNoYXB0ZXJJZCxVbml0SWQpLnRoZW4oKGRhdGE6YW55KT0+e1xyXG4gICAgICAgICAgICAgICAgZGF0YS5mb3JFYWNoKChlbGVtZW50OmFueSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChPYmplY3QoZWxlbWVudCkuaWQgPT0gbGVzc29uSWQpIHJlc29sdmUoZWxlbWVudCk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgZ2V0VGV4dEJvb2tCeUlkKGNoYXB0ZXJJZDphbnksIFVuaXRJZDphbnksIGxlc3NvbklkOmFueSl7XHJcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5nZXRMZXNzb25CeUlkKGNoYXB0ZXJJZCxVbml0SWQsbGVzc29uSWQpLnRoZW4oKGRhdGE6YW55KT0+e1xyXG4gICAgICAgICAgICAgICAgLy9kYXRhLmZvckVhY2goKGVsZW1lbnQ6YW55KSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgLy9pZiAoT2JqZWN0KGVsZW1lbnQpID09IFwidGV4dGJvb2tcIikgXHJcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShPYmplY3QoZGF0YSkudGV4dGJvb2spO1xyXG4gICAgICAgICAgICAgICAgLy99KTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG59Il19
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
var db_service_1 = require("./services/db.service");
var http_1 = require("@angular/http");
var header_component_1 = require("./components/header/header.component");
var home_component_1 = require("./pages/home/home.component");
var view_component_1 = require("./pages/view/view.component");
var quiz_component_1 = require("./pages/quiz/quiz.component");
var textbook_component_1 = require("./pages/textbook/textbook.component");
var pages_1 = require("./pages/pages");
var info_1 = require("./pages/home/info");
var info_component_1 = require("./pages/home/info/info.component");
var lessoninfo_component_1 = require("./pages/home/lessoninfo/lessoninfo.component");
var profile_component_1 = require("./pages/profile/profile.component");
var material_1 = require("@angular/material");
var platform_browser_1 = require("@angular/platform-browser");
var material_2 = require("@angular/material");
var sidebar_component_1 = require("./pages/home/sidebar/sidebar.component");
var pouchdbservice_service_1 = require("./services/pouchdbservice.service");
var bookmark_service_1 = require("./components/bookmarks/service/bookmark.service");
var AppComponent = (function () {
    function AppComponent(_componentFactoryResolver, zone, db, http, iconRegistry, sanitizer, database, bookmarkService) {
        this._componentFactoryResolver = _componentFactoryResolver;
        this.zone = zone;
        this.db = db;
        this.http = http;
        this.database = database;
        this.bookmarkService = bookmarkService;
        this.messages = [];
        this.history = [];
        this.headerData = { view: false, settings: {}, user: { name: "Kasun Jayawardana" } };
        this.chapters = [];
        this.showUnitButtonsOnSideBar = false;
        this.style = {
            body: {
                height: 0
            }
        };
    }
    AppComponent.prototype.ngOnChanges = function () {
        var head = document.getElementById("st-header");
        var body = document.getElementById("body");
        var B = document.body, H = document.documentElement, height = Math.max(B.scrollHeight, B.offsetHeight, H.clientHeight, H.scrollHeight, H.offsetHeight);
        this.style.body.height = (height - head.offsetHeight) + "px";
        console.log(this.style.body.height);
    };
    AppComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.http.get("assets/app.json").toPromise().then(function (response) {
            _this.header.data.settings = response.json();
        });
        this.database.init();
    };
    AppComponent.prototype.ngAfterViewChecked = function () {
    };
    AppComponent.prototype.headerCallBack = function (ev) {
        if (ev == "home") {
            this.handleViews(["home"]);
        }
        else if (ev == "bookmark") {
            var bookmark_data = this.currentPage.getBookMark();
            this.bookmarkService.addBookMark(bookmark_data, bookmark_data.name);
        }
        else if (ev == "menu") {
            this.sidenav.toggle();
        }
        else if (ev == "menu_settings") {
            this.handleViews(["profile"]);
        }
        else if (ev == "back") {
            if (this.history.length > 0) {
                var h = this.history[this.history.length - 1];
                for (var f in h) {
                    var fn = this[f];
                    fn(h[f]);
                }
                this.history.pop();
            }
            console.log("back");
        }
    };
    AppComponent.prototype.handleViews = function (data) {
        var _this = this;
        this.history.push({ handleViews: data });
        if (data[0] == "view") {
            this.sidenav.close().then(function (r) {
                _this.currentPage = _this.loadComponent(new pages_1.PageItem(view_component_1.ViewComponent, data[1]));
                _this.currentPage.callBack.subscribe(function (_data) {
                    if (_data[0] == "modulename")
                        _this.header.data.modulename = _data[1];
                });
            });
        }
        else if (data[0] == "exam") {
            this.sidenav.close().then(function (r) {
                _this.currentPage = _this.loadComponent(new pages_1.PageItem(quiz_component_1.QuizComponent, data[1]));
                _this.currentPage.callBack.subscribe(function (_data) {
                });
            });
        }
        else if (data[0] == "profile") {
            this.sidenav.close().then(function (r) {
                _this.currentPage = _this.loadComponent(new pages_1.PageItem(profile_component_1.ProfileComponent, data[1]));
                _this.currentPage.callBack.subscribe(function (_data) {
                });
            });
        }
        else if (data[0] == "textbook") {
            this.sidenav.close().then(function (r) {
                _this.currentPage = _this.loadComponent(new pages_1.PageItem(textbook_component_1.TextbookComponent, data[1]));
                _this.currentPage.callBack.subscribe(function (_data) {
                });
            });
        }
        else if (data[0] == "home") {
            this.sidenav.open();
            this.showUnitButtonsOnSideBar = false;
            var home = this.loadComponent(new pages_1.PageItem(home_component_1.HomeComponent, {}));
            home.callBack.subscribe(function (_data) {
                _this.handleViews(_data);
            });
        }
        this.header.data.view = data[0];
    };
    AppComponent.prototype.loadComponent = function (item) {
        this.history.push({ loadComponent: item });
        var componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
        var viewContainerRef = this.ContetnHost.viewContainerRef;
        viewContainerRef.clear();
        var componentRef = viewContainerRef.createComponent(componentFactory);
        var ref = componentRef.instance;
        ref.data = item.data;
        return ref;
    };
    AppComponent.prototype.handleSideBarCallbackEvent = function (data) {
        var _this = this;
        if (data.call == "chapter") {
            this.selectedChapterId = data.values[0];
            this.db.getChapterById(this.selectedChapterId).then(function (response) {
                var chapterView = _this.loadComponent(new info_1.InfoContentItem(info_component_1.InfoComponent, response));
                chapterView.callBack.subscribe(function (data) {
                    _this.showUnitButtonsOnSideBar = true;
                    _this.sidebar.selectedUnit = data;
                    _this.unitView(data);
                });
            });
        }
        else if (data.call == "unit") {
            this.selectedChapterId = data.values[0];
            var unitId = data.values[1];
            this.db.getUnitById(this.selectedChapterId, unitId).then(function (unit) {
                unit.chapterid = _this.selectedChapterId;
                _this.unitView(unit);
            });
        }
        this.header.data.view = 'home';
    };
    AppComponent.prototype.unitView = function (data) {
        var _this = this;
        data.selectedLessonId = data.lessons[0].id;
        var unitView = this.loadComponent(new info_1.InfoContentItem(lessoninfo_component_1.LessoninfoComponent, data));
        unitView.callBack.subscribe(function (_data) {
            var call = _data[0];
            var chapterid = _data[1];
            var unitid = _data[2];
            var lessonid = _data[3];
            if (call == "lesson") {
                _this.handleViews(["view", { chapterid: chapterid, unitid: unitid, lessonid: lessonid }]);
            }
            else if (call == "exam") {
                _this.handleViews(["exam", { chapterid: chapterid, unitid: unitid, lessonid: lessonid }]);
            }
            else if (call == "textbook") {
                _this.handleViews(["textbook", { chapterid: chapterid, unitid: unitid, lessonid: lessonid }]);
            }
        });
    };
    AppComponent.prototype.ngAfterViewInit = function () {
        var _this = this;
        window.addEventListener('resize', function () {
            _this.ngOnChanges();
        });
        setTimeout(function () {
            _this.db.getAllChapters().then(function (response) {
                _this.chapters = response;
            });
            _this.handleViews(["home"]);
            _this.ngOnChanges();
        }, 1);
        console.log('Registering messageing service');
        window['messageHandler'] = {
            zone: this.zone,
            componentFn: function (value) { return _this.send(value); },
            component: this
        };
        window['comp'] = this;
        var script = document.createElement('script');
        script.innerHTML = "function sendToApp(data){window['messageHandler'].zone.run(() => {window['messageHandler'].component.send(data);})}";
        document.getElementsByTagName('head')[0].appendChild(script);
    };
    AppComponent.prototype.send = function (value) {
        console.log('calledFromOutside ' + value);
        this.messages.push({ "text": value });
    };
    return AppComponent;
}());
__decorate([
    core_1.ViewChild('header'),
    __metadata("design:type", header_component_1.HeaderComponent)
], AppComponent.prototype, "header", void 0);
__decorate([
    core_1.ViewChild('sidenav'),
    __metadata("design:type", material_2.MdSidenav)
], AppComponent.prototype, "sidenav", void 0);
__decorate([
    core_1.ViewChild('sidebar'),
    __metadata("design:type", sidebar_component_1.SidebarComponent)
], AppComponent.prototype, "sidebar", void 0);
__decorate([
    core_1.ViewChild(pages_1.PageDirective),
    __metadata("design:type", pages_1.PageDirective)
], AppComponent.prototype, "ContetnHost", void 0);
AppComponent = __decorate([
    core_1.Component({
        selector: 'app-root',
        templateUrl: './app.html',
        styleUrls: ['./app.scss']
    }),
    __metadata("design:paramtypes", [core_1.ComponentFactoryResolver,
        core_1.NgZone, db_service_1.DB, http_1.Http,
        material_1.MdIconRegistry, platform_browser_1.DomSanitizer,
        pouchdbservice_service_1.PouchDBService,
        bookmark_service_1.BookmarkService])
], AppComponent);
exports.AppComponent = AppComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXBwLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiYXBwLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7O0FBQUEsc0NBQzhFO0FBRTlFLG9EQUE2RDtBQUM3RCxzQ0FBcUQ7QUFFckQseUVBQTRFO0FBRTVFLDhEQUFtRTtBQUNuRSw4REFBbUU7QUFDbkUsOERBQW1FO0FBQ25FLDBFQUEyRTtBQUUzRSx1Q0FBaUY7QUFFakYsMENBQXlHO0FBRXpHLG1FQUEwRTtBQUMxRSxxRkFBc0Y7QUFDdEYsdUVBQXdFO0FBRXhFLDhDQUEyRDtBQUMzRCw4REFBbUU7QUFFbkUsOENBQTJEO0FBQzNELDRFQUFnRjtBQUVoRiw0RUFBMkU7QUFDM0Usb0ZBQXlGO0FBT3pGLElBQWEsWUFBWTtJQW1CdkIsc0JBQW9CLHlCQUFtRCxFQUN6RCxJQUFXLEVBQVUsRUFBSyxFQUFVLElBQVMsRUFDckQsWUFBNEIsRUFBRSxTQUF1QixFQUM3QyxRQUF3QixFQUN4QixlQUFnQztRQUoxQiw4QkFBeUIsR0FBekIseUJBQXlCLENBQTBCO1FBQ3pELFNBQUksR0FBSixJQUFJLENBQU87UUFBVSxPQUFFLEdBQUYsRUFBRSxDQUFHO1FBQVUsU0FBSSxHQUFKLElBQUksQ0FBSztRQUU3QyxhQUFRLEdBQVIsUUFBUSxDQUFnQjtRQUN4QixvQkFBZSxHQUFmLGVBQWUsQ0FBaUI7UUF0QnRDLGFBQVEsR0FBRyxFQUFFLENBQUM7UUFFZCxZQUFPLEdBQVksRUFBRSxDQUFDO1FBR3RCLGVBQVUsR0FBTyxFQUFDLElBQUksRUFBQyxLQUFLLEVBQUUsUUFBUSxFQUFDLEVBQUUsRUFBRSxJQUFJLEVBQUMsRUFBQyxJQUFJLEVBQUMsbUJBQW1CLEVBQUMsRUFBQyxDQUFDO1FBR3BGLGFBQVEsR0FBTyxFQUFFLENBQUM7UUFFbEIsNkJBQXdCLEdBQU8sS0FBSyxDQUFDO1FBRTdCLFVBQUssR0FBTztZQUNsQixJQUFJLEVBQUM7Z0JBQ0gsTUFBTSxFQUFDLENBQUM7YUFDVDtTQUNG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QUFRLENBQUMsb0JBQW9CLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsV0FBVyxDQUFDLE1BQU0sQ0FBQyxDQUFDO0lBQy9ELENBQUM7SUFDRCwyQkFBSSxHQUFKLFVBQUssS0FBSztRQUNOLE9BQU8sQ0FBQyxHQUFHLENBQUMsb0JBQW9CLEdBQUcsS0FBSyxDQUFDLENBQUM7UUFDMUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsRUFBQyxNQUFNLEVBQUMsS0FBSyxFQUFDLENBQUMsQ0FBQztJQUN2QyxDQUFDO0lBRUgsbUJBQUM7QUFBRCxDQUFDLEFBaE9ELElBZ09DO0FBM05zQjtJQUFwQixnQkFBUyxDQUFDLFFBQVEsQ0FBQzs4QkFBUSxrQ0FBZTs0Q0FBQztBQTZFdEI7SUFBckIsZ0JBQVMsQ0FBQyxTQUFTLENBQUM7OEJBQVUsb0JBQVM7NkNBQUM7QUFDbkI7SUFBckIsZ0JBQVMsQ0FBQyxTQUFTLENBQUM7OEJBQVUsb0NBQWdCOzZDQUFDO0FBbUR0QjtJQUF6QixnQkFBUyxDQUFDLHFCQUFhLENBQUM7OEJBQWMscUJBQWE7aURBQUM7QUF0STFDLFlBQVk7SUFMeEIsZ0JBQVMsQ0FBQztRQUNULFFBQVEsRUFBRSxVQUFVO1FBQ3BCLFdBQVcsRUFBRSxZQUFZO1FBQ3pCLFNBQVMsRUFBRSxDQUFDLFlBQVksQ0FBQztLQUMxQixDQUFDO3FDQW9CK0MsK0JBQXdCO1FBQ3BELGFBQU0sRUFBYSxlQUFFLEVBQWUsV0FBSTtRQUN2Qyx5QkFBYyxFQUFhLCtCQUFZO1FBQ25DLHVDQUFjO1FBQ1Asa0NBQWU7R0F2Qm5DLFlBQVksQ0FnT3hCO0FBaE9ZLG9DQUFZIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tcG9uZW50LCBOZ1pvbmUsIENvbXBvbmVudEZhY3RvcnlSZXNvbHZlciwgVmlld0NoaWxkLCBcbiAgICBBZnRlclZpZXdJbml0LCBBZnRlclZpZXdDaGVja2VkLCBPbkNoYW5nZXMsIE9uSW5pdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuLy9pbXBvcnQgeyBSb3V0ZXIgfSAgICAgICAgICAgICAgIGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5pbXBvcnQgeyBEQiB9ICAgICAgICAgICAgICAgICAgIGZyb20gJy4vc2VydmljZXMvZGIuc2VydmljZSc7XG5pbXBvcnQgeyBIZWFkZXJzLCBIdHRwIH0gICAgICAgIGZyb20gJ0Bhbmd1bGFyL2h0dHAnO1xuXG5pbXBvcnQgeyBIZWFkZXJDb21wb25lbnQgfSAgICAgIGZyb20gJy4vY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyLmNvbXBvbmVudCc7XG5cbmltcG9ydCB7IEhvbWVDb21wb25lbnQgfSAgICAgICAgZnJvbSAnLi9wYWdlcy9ob21lL2hvbWUuY29tcG9uZW50JztcbmltcG9ydCB7IFZpZXdDb21wb25lbnQgfSAgICAgICAgZnJvbSAnLi9wYWdlcy92aWV3L3ZpZXcuY29tcG9uZW50JztcbmltcG9ydCB7IFF1aXpDb21wb25lbnQgIH0gICAgICAgZnJvbSAnLi9wYWdlcy9xdWl6L3F1aXouY29tcG9uZW50JztcbmltcG9ydCB7IFRleHRib29rQ29tcG9uZW50ICB9ICAgZnJvbSAnLi9wYWdlcy90ZXh0Ym9vay90ZXh0Ym9vay5jb21wb25lbnQnO1xuXG5pbXBvcnQgeyBQYWdlRGlyZWN0aXZlLCBQYWdlQ29tcG9uZW50SW50ZXJmYWNlLCBQYWdlSXRlbSB9ICBmcm9tICcuL3BhZ2VzL3BhZ2VzJztcblxuaW1wb3J0IHsgSW5mb0NvbnRlbnREaXJlY3RpdmUsIEluZm9Db250ZW50Q29tcG9uZW50SW50ZXJmYWNlLCBJbmZvQ29udGVudEl0ZW0gfSBmcm9tICcuL3BhZ2VzL2hvbWUvaW5mbyc7XG5cbmltcG9ydCB7IEluZm9Db21wb25lbnQgfSAgICAgICAgICBmcm9tICcuL3BhZ2VzL2hvbWUvaW5mby9pbmZvLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBMZXNzb25pbmZvQ29tcG9uZW50IH0gICAgZnJvbSAnLi9wYWdlcy9ob21lL2xlc3NvbmluZm8vbGVzc29uaW5mby5jb21wb25lbnQnO1xuaW1wb3J0IHsgUHJvZmlsZUNvbXBvbmVudCB9ICAgIGZyb20gJy4vcGFnZXMvcHJvZmlsZS9wcm9maWxlLmNvbXBvbmVudCc7XG5cbmltcG9ydCB7IE1kSWNvblJlZ2lzdHJ5IH0gICAgICAgICBmcm9tICdAYW5ndWxhci9tYXRlcmlhbCc7XG5pbXBvcnQgeyBEb21TYW5pdGl6ZXIgfSAgICAgICAgICAgZnJvbSAnQGFuZ3VsYXIvcGxhdGZvcm0tYnJvd3Nlcic7XG5cbmltcG9ydCB7IE1kU2lkZW5hdiB9ICAgICAgICAgICAgICBmcm9tICdAYW5ndWxhci9tYXRlcmlhbCc7XG5pbXBvcnQgeyBTaWRlYmFyQ29tcG9uZW50IH0gICAgICAgZnJvbSAnLi9wYWdlcy9ob21lL3NpZGViYXIvc2lkZWJhci5jb21wb25lbnQnO1xuXG5pbXBvcnQgeyBQb3VjaERCU2VydmljZSB9ICAgICAgICAgZnJvbSBcIi4vc2VydmljZXMvcG91Y2hkYnNlcnZpY2Uuc2VydmljZVwiO1xuaW1wb3J0IHsgQm9va21hcmtTZXJ2aWNlIH0gICAgICAgIGZyb20gJy4vY29tcG9uZW50cy9ib29rbWFya3Mvc2VydmljZS9ib29rbWFyay5zZXJ2aWNlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXJvb3QnLFxuICB0ZW1wbGF0ZVVybDogJy4vYXBwLmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9hcHAuc2NzcyddXG59KVxuZXhwb3J0IGNsYXNzIEFwcENvbXBvbmVudCBpbXBsZW1lbnRzIE9uSW5pdCwgQWZ0ZXJWaWV3SW5pdCwgQWZ0ZXJWaWV3Q2hlY2tlZCB7XG4gIHByaXZhdGUgbWVzc2FnZXMgPSBbXTtcbiAgcHJpdmF0ZSBjdXJyZW50UGFnZTphbnk7XG4gIHByaXZhdGUgaGlzdG9yeTpBcnJheTxhbnk+PVtdO1xuXG4gIEBWaWV3Q2hpbGQoJ2hlYWRlcicpIGhlYWRlcjpIZWFkZXJDb21wb25lbnQ7XG4gIHByaXZhdGUgaGVhZGVyRGF0YTphbnkgPSB7dmlldzpmYWxzZSwgc2V0dGluZ3M6e30sIHVzZXI6e25hbWU6XCJLYXN1biBKYXlhd2FyZGFuYVwifX07XG4gIHNvdXJjZXM6QXJyYXk8T2JqZWN0PjtcblxuICBjaGFwdGVyczphbnkgPSBbXTsgXG4gIHNlbGVjdGVkQ2hhcHRlcklkOmFueTsgXG4gIHNob3dVbml0QnV0dG9uc09uU2lkZUJhcjphbnkgPSBmYWxzZTsgXG5cbiAgcHJpdmF0ZSBzdHlsZTphbnkgPSB7XG4gICAgYm9keTp7XG4gICAgICBoZWlnaHQ6MFxuICAgIH1cbiAgfTtcbiAgXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgX2NvbXBvbmVudEZhY3RvcnlSZXNvbHZlcjogQ29tcG9uZW50RmFjdG9yeVJlc29sdmVyLFxuICAgICAgICBwcml2YXRlIHpvbmU6Tmdab25lLCBwcml2YXRlIGRiOkRCLCBwcml2YXRlIGh0dHA6SHR0cCxcbiAgICAgICAgaWNvblJlZ2lzdHJ5OiBNZEljb25SZWdpc3RyeSwgc2FuaXRpemVyOiBEb21TYW5pdGl6ZXIsXG4gICAgICAgIHByaXZhdGUgZGF0YWJhc2U6IFBvdWNoREJTZXJ2aWNlLFxuICAgICAgICBwcml2YXRlIGJvb2ttYXJrU2VydmljZTogQm9va21hcmtTZXJ2aWNlXG4gICAgICAgICl7IC8vLCBwcml2YXRlIHJvdXRlcjpSb3V0ZXJcblxuICAgIC8qaWNvblJlZ2lzdHJ5LmFkZFN2Z0ljb24oICdxdWl6Jywgc2FuaXRpemVyLmJ5cGFzc1NlY3VyaXR5VHJ1c3RSZXNvdXJjZVVybCgnLi9hc3NldHMvaWNvbnMvdGVzdC5naWYnKSk7XG4gICAgaWNvblJlZ2lzdHJ5LmFkZFN2Z0ljb24oICdsZXNzb24nLCBzYW5pdGl6ZXIuYnlwYXNzU2VjdXJpdHlUcnVzdFJlc291cmNlVXJsKCcuL2Fzc2V0cy9pY29ucy9sZXNzb24tc2VjdGlvbi5naWYnKSk7XG4gICAgaWNvblJlZ2lzdHJ5LmFkZFN2Z0ljb24oICdzaG9ydG5vdGUnLCBzYW5pdGl6ZXIuYnlwYXNzU2VjdXJpdHlUcnVzdFJlc291cmNlVXJsKCcuL2Fzc2V0cy9pY29ucy9zaG9ydG5vdGVzLmdpZicpKTtcbiAgICBpY29uUmVnaXN0cnkuYWRkU3ZnSWNvbiggJ3RleHRib29rJywgc2FuaXRpemVyLmJ5cGFzc1NlY3VyaXR5VHJ1c3RSZXNvdXJjZVVybCgnLi9hc3NldHMvaWNvbnMvdGV4dGJvb2suZ2lmJykpO1xuICAgIGljb25SZWdpc3RyeS5hZGRTdmdJY29uKCAnYWN0aXZpdHknLCBzYW5pdGl6ZXIuYnlwYXNzU2VjdXJpdHlUcnVzdFJlc291cmNlVXJsKCcuL2Fzc2V0cy9pY29ucy9hY3Rpdml0eS5naWYnKSk7Ki9cbiAgfVxuXG4gIG5nT25DaGFuZ2VzKCkge1xuICAgICAgbGV0IGhlYWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInN0LWhlYWRlclwiKTtcbiAgICAgIGxldCBib2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJib2R5XCIpO1xuICAgICAgLy9sZXQgZm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZm9vdFwiKTtcblxuICAgICAgbGV0IEIgPSBkb2N1bWVudC5ib2R5LFxuICAgICAgICAgIEggPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQsXG4gICAgICAgICAgaGVpZ2h0ID0gTWF0aC5tYXgoIEIuc2Nyb2xsSGVpZ2h0LCBCLm9mZnNldEhlaWdodCxILmNsaWVudEhlaWdodCwgSC5zY3JvbGxIZWlnaHQsIEgub2Zmc2V0SGVpZ2h0ICk7XG5cbiAgICAgIC8vdGhpcy5zdHlsZS5ib2R5LmhlaWdodCA9IChoZWlnaHQtaGVhZC5vZmZzZXRIZWlnaHQtZm9vdC5vZmZzZXRIZWlnaHQpICsgXCJweFwiO1xuICAgICAgdGhpcy5zdHlsZS5ib2R5LmhlaWdodCA9IChoZWlnaHQtaGVhZC5vZmZzZXRIZWlnaHQpICsgXCJweFwiO1xuXG4gICAgICBjb25zb2xlLmxvZyh0aGlzLnN0eWxlLmJvZHkuaGVpZ2h0KTtcbiAgfVxuXG4gIG5nT25Jbml0KCkge1xuICAgIHRoaXMuaHR0cC5nZXQoXCJhc3NldHMvYXBwLmpzb25cIikudG9Qcm9taXNlKCkudGhlbihyZXNwb25zZSA9PiB7XG4gICAgICAgIHRoaXMuaGVhZGVyLmRhdGEuc2V0dGluZ3MgPSByZXNwb25zZS5qc29uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmRhdGFiYXNlLmluaXQoKTtcbiAgfVxuXG4gIG5nQWZ0ZXJWaWV3Q2hlY2tlZCgpIHtcbiAgfVxuXG4gIGhlYWRlckNhbGxCYWNrKGV2KXtcbiAgICBpZiAoZXYgPT0gXCJob21lXCIpe1xuICAgICAgdGhpcy5oYW5kbGVWaWV3cyhbXCJob21lXCJdKTtcbiAgICB9IGVsc2UgaWYgKGV2ID09IFwiYm9va21hcmtcIil7XG4gICAgICBsZXQgYm9va21hcmtfZGF0YSA9IHRoaXMuY3VycmVudFBhZ2UuZ2V0Qm9va01hcmsoKTtcbiAgICAgIHRoaXMuYm9va21hcmtTZXJ2aWNlLmFkZEJvb2tNYXJrKGJvb2ttYXJrX2RhdGEsIGJvb2ttYXJrX2RhdGEubmFtZSk7XG4gICAgfSBlbHNlIGlmIChldiA9PSBcIm1lbnVcIil7XG4gICAgICB0aGlzLnNpZGVuYXYudG9nZ2xlKCk7XG4gICAgfSBlbHNlIGlmIChldiA9PSBcIm1lbnVfc2V0dGluZ3NcIil7XG4gICAgICB0aGlzLmhhbmRsZVZpZXdzKFtcInByb2ZpbGVcIl0pO1xuICAgIH0gZWxzZSBpZiAoZXYgPT0gXCJiYWNrXCIpe1xuICAgICAgaWYgKHRoaXMuaGlzdG9yeS5sZW5ndGggPiAwKXtcbiAgICAgICAgbGV0IGggPSB0aGlzLmhpc3RvcnlbdGhpcy5oaXN0b3J5Lmxlbmd0aC0xXTtcbiAgICAgICAgZm9yKGxldCBmIGluIGgpe1xuICAgICAgICAgIGxldCBmbiA9IHRoaXNbZl07XG4gICAgICAgICAgZm4oaFtmXSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5oaXN0b3J5LnBvcCgpO1xuICAgICAgfVxuICAgICAgY29uc29sZS5sb2coXCJiYWNrXCIpO1xuICAgIH1cbiAgfVxuICBcbiAgQFZpZXdDaGlsZCgnc2lkZW5hdicpIHNpZGVuYXY6IE1kU2lkZW5hdjtcbiAgQFZpZXdDaGlsZCgnc2lkZWJhcicpIHNpZGViYXI6IFNpZGViYXJDb21wb25lbnQ7XG4gIGhhbmRsZVZpZXdzKGRhdGEpe1xuICAgIHRoaXMuaGlzdG9yeS5wdXNoKHtoYW5kbGVWaWV3czpkYXRhfSk7XG4gICAgXG4gICAgaWYgKGRhdGFbMF09PVwidmlld1wiKXtcbiAgICAgIHRoaXMuc2lkZW5hdi5jbG9zZSgpLnRoZW4ocj0+e1xuICAgICAgICB0aGlzLmN1cnJlbnRQYWdlID0gdGhpcy5sb2FkQ29tcG9uZW50KG5ldyBQYWdlSXRlbShWaWV3Q29tcG9uZW50LCBkYXRhWzFdKSk7XG4gICAgICAgIHRoaXMuY3VycmVudFBhZ2UuY2FsbEJhY2suc3Vic2NyaWJlKChfZGF0YTpPYmplY3QpPT57XG4gICAgICAgICAgaWYgKF9kYXRhWzBdID09IFwibW9kdWxlbmFtZVwiKSB0aGlzLmhlYWRlci5kYXRhLm1vZHVsZW5hbWUgPSBfZGF0YVsxXTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9ICBcbiAgICAvL0Vsc2UgRXhhbSBwYWdlXG4gICAgZWxzZSBpZiAoZGF0YVswXT09XCJleGFtXCIpIHtcbiAgICAgIHRoaXMuc2lkZW5hdi5jbG9zZSgpLnRoZW4ocj0+e1xuICAgICAgICB0aGlzLmN1cnJlbnRQYWdlID0gdGhpcy5sb2FkQ29tcG9uZW50KG5ldyBQYWdlSXRlbShRdWl6Q29tcG9uZW50LCBkYXRhWzFdKSk7XG4gICAgICAgIHRoaXMuY3VycmVudFBhZ2UuY2FsbEJhY2suc3Vic2NyaWJlKChfZGF0YTpPYmplY3QpPT57XG4gICAgICAgICAgXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfSAgXG4gICAgLy9FbHNlIFByb2ZpbGVcbiAgICBlbHNlIGlmIChkYXRhWzBdPT1cInByb2ZpbGVcIikge1xuICAgICAgdGhpcy5zaWRlbmF2LmNsb3NlKCkudGhlbihyPT57XG4gICAgICAgIHRoaXMuY3VycmVudFBhZ2UgPSB0aGlzLmxvYWRDb21wb25lbnQobmV3IFBhZ2VJdGVtKFByb2ZpbGVDb21wb25lbnQsIGRhdGFbMV0pKTtcbiAgICAgICAgdGhpcy5jdXJyZW50UGFnZS5jYWxsQmFjay5zdWJzY3JpYmUoKF9kYXRhOk9iamVjdCk9PntcbiAgICAgICAgICBcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9ICBcbiAgICAvL0Vsc2UgVGV4dGJvb2sgcGFnZVxuICAgIGVsc2UgaWYgKGRhdGFbMF09PVwidGV4dGJvb2tcIikge1xuICAgICAgdGhpcy5zaWRlbmF2LmNsb3NlKCkudGhlbihyPT57XG4gICAgICAgIHRoaXMuY3VycmVudFBhZ2UgPSB0aGlzLmxvYWRDb21wb25lbnQobmV3IFBhZ2VJdGVtKFRleHRib29rQ29tcG9uZW50LCBkYXRhWzFdKSk7XG4gICAgICAgIHRoaXMuY3VycmVudFBhZ2UuY2FsbEJhY2suc3Vic2NyaWJlKChfZGF0YTpPYmplY3QpPT57XG4gICAgICAgICAgXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfSAgXG4gICAgLy9FbHNlIEhvbWUgcGFnZVxuICAgIGVsc2UgaWYgKGRhdGFbMF09PVwiaG9tZVwiKSB7XG4gICAgICB0aGlzLnNpZGVuYXYub3BlbigpOyBcbiAgICAgIHRoaXMuc2hvd1VuaXRCdXR0b25zT25TaWRlQmFyID0gZmFsc2U7ICAgICBcbiAgICAgIGxldCBob21lID0gdGhpcy5sb2FkQ29tcG9uZW50KG5ldyBQYWdlSXRlbShIb21lQ29tcG9uZW50LCB7fSkpO1xuICAgICAgaG9tZS5jYWxsQmFjay5zdWJzY3JpYmUoKF9kYXRhOk9iamVjdCk9PntcbiAgICAgICAgdGhpcy5oYW5kbGVWaWV3cyhfZGF0YSk7XG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhpcy5oZWFkZXIuZGF0YS52aWV3ID0gZGF0YVswXTtcbiAgfVxuXG4gIEBWaWV3Q2hpbGQoUGFnZURpcmVjdGl2ZSkgQ29udGV0bkhvc3Q6IFBhZ2VEaXJlY3RpdmU7XG4gIGxvYWRDb21wb25lbnQoaXRlbTpQYWdlSXRlbSkge1xuXG4gICAgdGhpcy5oaXN0b3J5LnB1c2goe2xvYWRDb21wb25lbnQ6aXRlbX0pO1xuXG4gICAgbGV0IGNvbXBvbmVudEZhY3RvcnkgPSB0aGlzLl9jb21wb25lbnRGYWN0b3J5UmVzb2x2ZXIucmVzb2x2ZUNvbXBvbmVudEZhY3RvcnkoaXRlbS5jb21wb25lbnQpO1xuICAgIGxldCB2aWV3Q29udGFpbmVyUmVmID0gdGhpcy5Db250ZXRuSG9zdC52aWV3Q29udGFpbmVyUmVmO1xuICAgIHZpZXdDb250YWluZXJSZWYuY2xlYXIoKTtcbiAgICBsZXQgY29tcG9uZW50UmVmID0gdmlld0NvbnRhaW5lclJlZi5jcmVhdGVDb21wb25lbnQoY29tcG9uZW50RmFjdG9yeSk7XG4gICAgbGV0IHJlZjphbnkgPSAoPFBhZ2VDb21wb25lbnRJbnRlcmZhY2U+Y29tcG9uZW50UmVmLmluc3RhbmNlKTtcbiAgICByZWYuZGF0YSA9IGl0ZW0uZGF0YTtcbiAgICByZXR1cm4gcmVmO1xuICB9XG5cbiAgaGFuZGxlU2lkZUJhckNhbGxiYWNrRXZlbnQoZGF0YTphbnkpe1xuICAgIGlmIChkYXRhLmNhbGwgPT0gXCJjaGFwdGVyXCIpe1xuICAgICAgdGhpcy5zZWxlY3RlZENoYXB0ZXJJZCA9IGRhdGEudmFsdWVzWzBdO1xuICAgICAgdGhpcy5kYi5nZXRDaGFwdGVyQnlJZCh0aGlzLnNlbGVjdGVkQ2hhcHRlcklkKS50aGVuKChyZXNwb25zZTphbnkpID0+IHtcbiAgICAgICAgbGV0IGNoYXB0ZXJWaWV3ID0gdGhpcy5sb2FkQ29tcG9uZW50KG5ldyBJbmZvQ29udGVudEl0ZW0oSW5mb0NvbXBvbmVudCwgcmVzcG9uc2UpKTtcbiAgICAgICAgY2hhcHRlclZpZXcuY2FsbEJhY2suc3Vic2NyaWJlKChkYXRhOk9iamVjdCk9PntcbiAgICAgICAgICB0aGlzLnNob3dVbml0QnV0dG9uc09uU2lkZUJhciA9IHRydWU7XG4gICAgICAgICAgdGhpcy5zaWRlYmFyLnNlbGVjdGVkVW5pdCA9IGRhdGE7XG4gICAgICAgICAgdGhpcy51bml0VmlldyhkYXRhKTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKGRhdGEuY2FsbCA9PSBcInVuaXRcIil7XG4gICAgICB0aGlzLnNlbGVjdGVkQ2hhcHRlcklkID0gZGF0YS52YWx1ZXNbMF07XG4gICAgICBsZXQgdW5pdElkID0gZGF0YS52YWx1ZXNbMV07XG4gICAgICB0aGlzLmRiLmdldFVuaXRCeUlkKHRoaXMuc2VsZWN0ZWRDaGFwdGVySWQsIHVuaXRJZCkudGhlbigodW5pdDphbnkpPT57XG4gICAgICAgIHVuaXQuY2hhcHRlcmlkID0gdGhpcy5zZWxlY3RlZENoYXB0ZXJJZDtcbiAgICAgICAgdGhpcy51bml0Vmlldyh1bml0KTtcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLmhlYWRlci5kYXRhLnZpZXcgPSAnaG9tZSc7XG4gIH1cblxuICB1bml0VmlldyhkYXRhKXtcbiAgICAgIGRhdGEuc2VsZWN0ZWRMZXNzb25JZCA9IGRhdGEubGVzc29uc1swXS5pZDtcbiAgICAgIGxldCB1bml0VmlldyA9IHRoaXMubG9hZENvbXBvbmVudChuZXcgSW5mb0NvbnRlbnRJdGVtKExlc3NvbmluZm9Db21wb25lbnQsIGRhdGEpKTtcbiAgICAgIHVuaXRWaWV3LmNhbGxCYWNrLnN1YnNjcmliZSgoX2RhdGE6T2JqZWN0KT0+e1xuICAgICAgICBsZXQgY2FsbCA9IF9kYXRhWzBdO1xuICAgICAgICBsZXQgY2hhcHRlcmlkID0gX2RhdGFbMV07XG4gICAgICAgIGxldCB1bml0aWQgPSBfZGF0YVsyXTtcbiAgICAgICAgbGV0IGxlc3NvbmlkID0gX2RhdGFbM107XG5cbiAgICAgICAgaWYgKGNhbGwgPT0gXCJsZXNzb25cIil7XG4gICAgICAgICAgdGhpcy5oYW5kbGVWaWV3cyhbXCJ2aWV3XCIsIHtjaGFwdGVyaWQ6IGNoYXB0ZXJpZCwgdW5pdGlkOnVuaXRpZCwgbGVzc29uaWQ6bGVzc29uaWR9XSk7XG4gICAgICAgIH0gZWxzZSBpZiAoY2FsbCA9PSBcImV4YW1cIil7XG4gICAgICAgICAgdGhpcy5oYW5kbGVWaWV3cyhbXCJleGFtXCIsIHtjaGFwdGVyaWQ6IGNoYXB0ZXJpZCwgdW5pdGlkOnVuaXRpZCwgbGVzc29uaWQ6bGVzc29uaWR9XSk7XG4gICAgICAgIH0gZWxzZSBpZiAoY2FsbCA9PSBcInRleHRib29rXCIpe1xuICAgICAgICAgIHRoaXMuaGFuZGxlVmlld3MoW1widGV4dGJvb2tcIiwge2NoYXB0ZXJpZDogY2hhcHRlcmlkLCB1bml0aWQ6dW5pdGlkLCBsZXNzb25pZDpsZXNzb25pZH1dKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gIH1cblxuICAvL01lc3NhZ2UgUmVjZXZlciBmdW5jdGlvblxuICBuZ0FmdGVyVmlld0luaXQoKSB7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpPT57XG4gICAgICB0aGlzLm5nT25DaGFuZ2VzKCk7XG4gICAgfSlcblxuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuXG4gICAgICB0aGlzLmRiLmdldEFsbENoYXB0ZXJzKCkudGhlbihyZXNwb25zZSA9PiB7XG4gICAgICAgICAgdGhpcy5jaGFwdGVycyA9IHJlc3BvbnNlO1xuICAgICAgfSk7XG4gICAgICBcbiAgICAgIHRoaXMuaGFuZGxlVmlld3MoW1wiaG9tZVwiXSk7XG4gICAgICB0aGlzLm5nT25DaGFuZ2VzKCk7XG4gICAgfSwgMSk7XG4gICAgXG4gICAgLy9SZWdpc3RlcmluZyBtZXNzYWdlaW5nIHNlcnZpY2VcbiAgICBjb25zb2xlLmxvZygnUmVnaXN0ZXJpbmcgbWVzc2FnZWluZyBzZXJ2aWNlJyk7XG4gICAgd2luZG93WydtZXNzYWdlSGFuZGxlciddID0ge1xuICAgICAgem9uZTogdGhpcy56b25lLCBcbiAgICAgIGNvbXBvbmVudEZuOiAodmFsdWUpID0+IHRoaXMuc2VuZCh2YWx1ZSksIFxuICAgICAgY29tcG9uZW50OiB0aGlzXG4gICAgfTtcbiAgICB3aW5kb3dbJ2NvbXAnXSA9IHRoaXM7XG5cbiAgICAvL0luamVjdGluZyBtZXNzYWdlUmVjZXZlckpTXG4gICAgbGV0IHNjcmlwdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NjcmlwdCcpO1xuICAgIHNjcmlwdC5pbm5lckhUTUwgPSBcImZ1bmN0aW9uIHNlbmRUb0FwcChkYXRhKXt3aW5kb3dbJ21lc3NhZ2VIYW5kbGVyJ10uem9uZS5ydW4oKCkgPT4ge3dpbmRvd1snbWVzc2FnZUhhbmRsZXInXS5jb21wb25lbnQuc2VuZChkYXRhKTt9KX1cIjtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZSgnaGVhZCcpWzBdLmFwcGVuZENoaWxkKHNjcmlwdCk7XG4gIH1cbiAgc2VuZCh2YWx1ZSkge1xuICAgICAgY29uc29sZS5sb2coJ2NhbGxlZEZyb21PdXRzaWRlICcgKyB2YWx1ZSk7XG4gICAgICB0aGlzLm1lc3NhZ2VzLnB1c2goe1widGV4dFwiOnZhbHVlfSk7XG4gIH1cblxufVxuIl19
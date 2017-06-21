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
var db_service_1 = require("../../services/db.service");
var contents_1 = require("../../components/contents");
var html5_component_1 = require("../../components/html5/html5.component");
var image_component_1 = require("../../components/image/image.component");
var video_component_1 = require("../../components/video/video.component");
var ViewComponent = (function () {
    function ViewComponent(http, db, _componentFactoryResolver) {
        this.http = http;
        this.db = db;
        this._componentFactoryResolver = _componentFactoryResolver;
        this.data = {};
        this.callBack = new core_1.EventEmitter();
        this.loaded = false;
        this.canGoPrevious = false;
        this.canGoNext = false;
    }
    ;
    ViewComponent.prototype.ngOnChanges = function () {
    };
    ViewComponent.prototype.ngAfterViewInit = function () {
        var _this = this;
        this.data.currentSlide = 0;
        this.data.path = "assets/data/" + this.data.chapterid + "/" + this.data.unitid + "/" + this.data.lessonid + "/";
        this.db.getLessonById(this.data.chapterid, this.data.unitid, this.data.lessonid).then(function (lesson) {
            _this.data.lesson = lesson;
            _this.startSlides();
        });
    };
    ViewComponent.prototype.startSlides = function () {
        var _this = this;
        var slide = this.data.lesson.content[this.data.currentSlide];
        this.canGoNext = this.data.currentSlide < this.data.lesson.content.length - 1;
        this.canGoPrevious = this.data.currentSlide > 0;
        switch (slide.type) {
            case "image":
                this.loadComponent(new contents_1.ContentItem(image_component_1.ImageComponent, { url: this.data.path + slide.data.url }));
                break;
            case "video":
                var sources_1 = [];
                slide.data.url.forEach(function (element) {
                    var elem = Object.assign({}, element);
                    elem.src = _this.data.path + elem.src;
                    sources_1.push(elem);
                });
                this.loadComponent(new contents_1.ContentItem(video_component_1.VideoComponent, { sources: sources_1 }));
                break;
            case "activity":
                this.loadComponent(new contents_1.ContentItem(html5_component_1.html5Component, { path: this.data.path, url: this.data.path + slide.data.url, id: slide.data.id, call: slide.data.call }));
                break;
        }
        this.callBack.emit(["modulename", slide.name]);
    };
    ViewComponent.prototype.nextSlide = function () {
        if (this.data.currentSlide + 1 >= this.data.lesson.content.length)
            return;
        this.canGoNext = true;
        this.data.currentSlide++;
        this.startSlides();
    };
    ViewComponent.prototype.PreviousSlide = function () {
        if (this.data.currentSlide <= 0)
            return;
        this.canGoPrevious = true;
        this.data.currentSlide--;
        this.startSlides();
    };
    ViewComponent.prototype.loadComponent = function (item) {
        var _this = this;
        var componentFactory = this._componentFactoryResolver.resolveComponentFactory(item.component);
        var viewContainerRef = this.ContetnHost.viewContainerRef;
        viewContainerRef.clear();
        var componentRef = viewContainerRef.createComponent(componentFactory);
        var ref = componentRef.instance;
        this.currentComponent = ref;
        ref.data = item.data;
        this.loaded = false;
        ref.callBack.subscribe(function (_data) { _this.viewCallBack(_data); });
    };
    ViewComponent.prototype.viewCallBack = function (_data) {
        this.loaded = (_data && _data.loaded);
    };
    ViewComponent.prototype.getBookMark = function () {
        var r = this.currentComponent.getBookMark();
        r.chapterId = this.data.chapterid;
        r.unitId = this.data.unitid;
        r.lessonId = this.data.lessonid;
        r.currentSlide = this.data.currentSlide;
        var slide = this.data.lesson.content[this.data.currentSlide];
        r.name = slide.name;
        return r;
    };
    return ViewComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], ViewComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], ViewComponent.prototype, "callBack", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Boolean)
], ViewComponent.prototype, "loaded", void 0);
__decorate([
    core_1.ViewChild(contents_1.ContentDirective),
    __metadata("design:type", contents_1.ContentDirective)
], ViewComponent.prototype, "ContetnHost", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ViewComponent.prototype, "getBookMark", null);
ViewComponent = __decorate([
    core_1.Component({
        selector: 'app-view',
        styleUrls: ['./view.component.scss'],
        templateUrl: './view.component.html'
    }),
    __metadata("design:paramtypes", [http_1.Http, db_service_1.DB, core_1.ComponentFactoryResolver])
], ViewComponent);
exports.ViewComponent = ViewComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJ2aWV3LmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUU2RDtBQUM3RCxzQ0FBNkQ7QUFDN0Qsd0RBQXlFO0FBQ3pFLHNEQUN5RTtBQUN6RSwwRUFBc0Y7QUFDdEYsMEVBQXNGO0FBQ3RGLDBFQUFzRjtBQVF0RixJQUFhLGFBQWE7SUFVeEIsdUJBQW9CLElBQVMsRUFBVSxFQUFLLEVBQVUseUJBQW1EO1FBQXJGLFNBQUksR0FBSixJQUFJLENBQUs7UUFBVSxPQUFFLEdBQUYsRUFBRSxDQUFHO1FBQVUsOEJBQXlCLEdBQXpCLHlCQUF5QixDQUEwQjtRQVRoRyxTQUFJLEdBQU8sRUFBRSxDQUFDO1FBQ2IsYUFBUSxHQUF3QixJQUFJLG1CQUFZLEVBQUUsQ0FBQztRQUNwRCxXQUFNLEdBQVcsS0FBSyxDQUFDO1FBSXhCLGtCQUFhLEdBQVcsS0FBSyxDQUFDO1FBQzlCLGNBQVMsR0FBVyxLQUFLLENBQUM7SUFFMEUsQ0FBQztJQUYzRSxDQUFDO0lBSW5DLG1DQUFXLEdBQVg7SUFFQSxDQUFDO0lBRUQsdUNBQWUsR0FBZjtRQUFBLGlCQVVDO1FBUEcsSUFBSSxDQUFDLElBQUksQ0FBQyxZQUFZLEdBQUcsQ0FBQyxDQUFDO1FBQzNCLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxHQUFHLGNBQWMsR0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsR0FBQyxHQUFHLEdBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUMsR0FBRyxHQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxHQUFDLEdBQUcsQ0FBQztRQUNwRyxJQUFJLENBQUMsRUFBRSxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFFBQVEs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UyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDO1FBQ2xDLENBQUMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUM7UUFDNUIsQ0FBQyxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQztRQUNoQyxDQUFDLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDO1FBRXhDLElBQUksS0FBSyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxDQUFDO1FBQzdELENBQUMsQ0FBQyxJQUFJLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQztRQUVwQixNQUFNLENBQUMsQ0FBQyxDQUFDO0lBQ1gsQ0FBQztJQUVILG9CQUFDO0FBQUQsQ0FBQyxBQWhHRCxJQWdHQztBQS9GVTtJQUFSLFlBQUssRUFBRTs7MkNBQWU7QUFDYjtJQUFULGFBQU0sRUFBRTs4QkFBVSxtQkFBWTsrQ0FBOEI7QUFDcEQ7SUFBUixZQUFLLEVBQUU7OzZDQUF3QjtBQStESDtJQUE1QixnQkFBUyxDQUFDLDJCQUFnQixDQUFDOzhCQUFjLDJCQUFnQjtrREFBQztBQWlCakQ7SUFBVCxhQUFNLEVBQUU7Ozs7Z0RBV1I7QUE5RlUsYUFBYTtJQUx6QixnQkFBUyxDQUFDO1FBQ1QsUUFBUSxFQUFFLFVBQVU7UUFDcEIsU0FBUyxFQUFFLENBQUMsdUJBQXVCLENBQUM7UUFDcEMsV0FBVyxFQUFDLHVCQUF1QjtLQUNwQyxDQUFDO3FDQVd5QixXQUFJLEVBQWEsZUFBRSxFQUFxQywrQkFBd0I7R0FWOUYsYUFBYSxDQWdHekI7QUFoR1ksc0NBQWEiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21wb25lbnQsIElucHV0LCBPdXRwdXQsIEV2ZW50RW1pdHRlciwgXHJcbiAgICAgICAgIENvbXBvbmVudEZhY3RvcnlSZXNvbHZlciwgQWZ0ZXJWaWV3SW5pdCwgXHJcbiAgICAgICAgIFZpZXdDaGlsZCwgT25DaGFuZ2VzIH0gICAgICAgICBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgSGVhZGVycywgSHR0cCB9ICAgICAgICAgICAgICAgIGZyb20gJ0Bhbmd1bGFyL2h0dHAnO1xyXG5pbXBvcnQgeyBEQiB9ICAgICAgICAgICAgICAgICAgICAgICAgICAgZnJvbSAnLi4vLi4vc2VydmljZXMvZGIuc2VydmljZSc7XHJcbmltcG9ydCB7IENvbnRlbnRDb21wb25lbnRJbnRlcmZhY2UsIENvbnRlbnREaXJlY3RpdmUsIFxyXG4gICAgICAgICBDb250ZW50SXRlbSB9ICAgICAgICAgICAgICAgICAgZnJvbSAnLi4vLi4vY29tcG9uZW50cy9jb250ZW50cyc7XHJcbmltcG9ydCB7IGh0bWw1Q29tcG9uZW50IH0gICAgICAgICAgICAgICBmcm9tICcuLi8uLi9jb21wb25lbnRzL2h0bWw1L2h0bWw1LmNvbXBvbmVudCc7XHJcbmltcG9ydCB7IEltYWdlQ29tcG9uZW50IH0gICAgICAgICAgICAgICBmcm9tICcuLi8uLi9jb21wb25lbnRzL2ltYWdlL2ltYWdlLmNvbXBvbmVudCc7XHJcbmltcG9ydCB7IFZpZGVvQ29tcG9uZW50IH0gICAgICAgICAgICAgICBmcm9tICcuLi8uLi9jb21wb25lbnRzL3ZpZGVvL3ZpZGVvLmNvbXBvbmVudCc7XHJcblxyXG5cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdhcHAtdmlldycsXHJcbiAgc3R5bGVVcmxzOiBbJy4vdmlldy5jb21wb25lbnQuc2NzcyddLFxyXG4gIHRlbXBsYXRlVXJsOicuL3ZpZXcuY29tcG9uZW50Lmh0bWwnXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBWaWV3Q29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XHJcbiAgQElucHV0KCkgZGF0YTphbnkgPSB7fTtcclxuICBAT3V0cHV0KCkgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPE9iamVjdD4gPSBuZXcgRXZlbnRFbWl0dGVyKCk7XHJcbiAgQElucHV0KCkgbG9hZGVkOmJvb2xlYW4gPSBmYWxzZTtcclxuICBcclxuICBwcml2YXRlIGN1cnJlbnRDb21wb25lbnQ6YW55O1xyXG5cclxuICBwcml2YXRlIGNhbkdvUHJldmlvdXM6Ym9vbGVhbiA9IGZhbHNlO1xyXG4gIHByaXZhdGUgY2FuR29OZXh0OmJvb2xlYW4gPSBmYWxzZTs7XHJcblxyXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgaHR0cDpIdHRwLCBwcml2YXRlIGRiOkRCLCBwcml2YXRlIF9jb21wb25lbnRGYWN0b3J5UmVzb2x2ZXI6IENvbXBvbmVudEZhY3RvcnlSZXNvbHZlciwpe31cclxuXHJcbiAgbmdPbkNoYW5nZXMoKSB7XHJcbiAgICAvL3RoaXMuaGNzLnVwZGF0ZVNldHRpbmdzKFwic2hvd0JhY2tcIiwgdHJ1ZSk7XHJcbiAgfVxyXG5cclxuICBuZ0FmdGVyVmlld0luaXQoKSB7XHJcbiAgICAvL3RoaXMuaHR0cC5nZXQoXCJhc3NldHMvXCIrdGhpcy5kYXRhLnBhdGgrXCIvZGVzY3JpcHRvci5qc29uXCIpLnRvUHJvbWlzZSgpLnRoZW4ocmVzcG9uc2UgPT4ge1xyXG4gICAgICAvL3RoaXMuZGF0YSA9IHJlc3BvbnNlLmpzb24oKTtcclxuICAgICAgdGhpcy5kYXRhLmN1cnJlbnRTbGlkZSA9IDA7XHJcbiAgICAgIHRoaXMuZGF0YS5wYXRoID0gXCJhc3NldHMvZGF0YS9cIit0aGlzLmRhdGEuY2hhcHRlcmlkK1wiL1wiK3RoaXMuZGF0YS51bml0aWQrXCIvXCIrdGhpcy5kYXRhLmxlc3NvbmlkK1wiL1wiO1xyXG4gICAgICB0aGlzLmRiLmdldExlc3NvbkJ5SWQodGhpcy5kYXRhLmNoYXB0ZXJpZCx0aGlzLmRhdGEudW5pdGlkLHRoaXMuZGF0YS5sZXNzb25pZCkudGhlbihsZXNzb24gPT4ge1xyXG4gICAgICAgIHRoaXMuZGF0YS5sZXNzb24gPSBsZXNzb247XHJcbiAgICAgICAgdGhpcy5zdGFydFNsaWRlcygpO1xyXG4gICAgICB9KTtcclxuICAgIC8vfSk7XHJcbiAgfVxyXG5cclxuICBzdGFydFNsaWRlcygpe1xyXG4gICAgbGV0IHNsaWRlID0gdGhpcy5kYXRhLmxlc3Nvbi5jb250ZW50W3RoaXMuZGF0YS5jdXJyZW50U2xpZGVdO1xyXG4gICAgdGhpcy5jYW5Hb05leHQgPSB0aGlzLmRhdGEuY3VycmVudFNsaWRlIDwgdGhpcy5kYXRhLmxlc3Nvbi5jb250ZW50Lmxlbmd0aC0xO1xyXG4gICAgdGhpcy5jYW5Hb1ByZXZpb3VzID0gdGhpcy5kYXRhLmN1cnJlbnRTbGlkZSA+IDA7IFxyXG4gICAgc3dpdGNoKHNsaWRlLnR5cGUpe1xyXG4gICAgICBjYXNlIFwiaW1hZ2VcIjpcclxuICAgICAgICB0aGlzLmxvYWRDb21wb25lbnQobmV3IENvbnRlbnRJdGVtKEltYWdlQ29tcG9uZW50LCB7dXJsOiB0aGlzLmRhdGEucGF0aCtzbGlkZS5kYXRhLnVybH0pKTtcclxuICAgICAgICBicmVhaztcclxuICAgICAgY2FzZSBcInZpZGVvXCI6XHJcbiAgICAgICAgbGV0IHNvdXJjZXMgPSBbXTtcclxuICAgICAgICBzbGlkZS5kYXRhLnVybC5mb3JFYWNoKGVsZW1lbnQgPT4ge1xyXG4gICAgICAgICAgbGV0IGVsZW0gPSBPYmplY3QuYXNzaWduKHt9LCBlbGVtZW50KTtcclxuICAgICAgICAgIGVsZW0uc3JjID0gdGhpcy5kYXRhLnBhdGgrZWxlbS5zcmM7XHJcbiAgICAgICAgICBzb3VyY2VzLnB1c2goZWxlbSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgdGhpcy5sb2FkQ29tcG9uZW50KG5ldyBDb250ZW50SXRlbShWaWRlb0NvbXBvbmVudCwge3NvdXJjZXM6IHNvdXJjZXN9KSk7XHJcbiAgICAgICAgYnJlYWs7XHJcbiAgICAgIGNhc2UgXCJhY3Rpdml0eVwiOlxyXG4gICAgICAgIHRoaXMubG9hZENvbXBvbmVudChuZXcgQ29udGVudEl0ZW0oaHRtbDVDb21wb25lbnQsIHtwYXRoOiB0aGlzLmRhdGEucGF0aCwgdXJsOiB0aGlzLmRhdGEucGF0aCtzbGlkZS5kYXRhLnVybCwgaWQ6IHNsaWRlLmRhdGEuaWQsIGNhbGw6IHNsaWRlLmRhdGEuY2FsbH0pKTtcclxuICAgICAgICBicmVhaztcclxuICAgIH1cclxuICAgIHRoaXMuY2FsbEJhY2suZW1pdChbXCJtb2R1bGVuYW1lXCIsIHNsaWRlLm5hbWVdKTtcclxuICB9XHJcblxyXG4gIG5leHRTbGlkZSgpe1xyXG4gICAgaWYgKHRoaXMuZGF0YS5jdXJyZW50U2xpZGUrMSA+PSB0aGlzLmRhdGEubGVzc29uLmNvbnRlbnQubGVuZ3RoKSByZXR1cm47XHJcbiAgICB0aGlzLmNhbkdvTmV4dCA9IHRydWU7XHJcbiAgICB0aGlzLmRhdGEuY3VycmVudFNsaWRlKys7XHJcbiAgICB0aGlzLnN0YXJ0U2xpZGVzKCk7XHJcbiAgfVxyXG5cclxuICBQcmV2aW91c1NsaWRlKCl7XHJcbiAgICBpZiAodGhpcy5kYXRhLmN1cnJlbnRTbGlkZSA8PSAwKSByZXR1cm47XHJcbiAgICB0aGlzLmNhbkdvUHJldmlvdXMgPSB0cnVlO1xyXG4gICAgdGhpcy5kYXRhLmN1cnJlbnRTbGlkZS0tO1xyXG4gICAgdGhpcy5zdGFydFNsaWRlcygpO1xyXG4gIH1cclxuXHJcbiAgQFZpZXdDaGlsZChDb250ZW50RGlyZWN0aXZlKSBDb250ZXRuSG9zdDogQ29udGVudERpcmVjdGl2ZTtcclxuICBsb2FkQ29tcG9uZW50KGl0ZW06Q29udGVudEl0ZW0pIHtcclxuICAgIGxldCBjb21wb25lbnRGYWN0b3J5ID0gdGhpcy5fY29tcG9uZW50RmFjdG9yeVJlc29sdmVyLnJlc29sdmVDb21wb25lbnRGYWN0b3J5KGl0ZW0uY29tcG9uZW50KTtcclxuICAgIGxldCB2aWV3Q29udGFpbmVyUmVmID0gdGhpcy5Db250ZXRuSG9zdC52aWV3Q29udGFpbmVyUmVmO1xyXG4gICAgdmlld0NvbnRhaW5lclJlZi5jbGVhcigpO1xyXG4gICAgbGV0IGNvbXBvbmVudFJlZiA9IHZpZXdDb250YWluZXJSZWYuY3JlYXRlQ29tcG9uZW50KGNvbXBvbmVudEZhY3RvcnkpO1xyXG4gICAgbGV0IHJlZjphbnkgPSAoPENvbnRlbnRDb21wb25lbnRJbnRlcmZhY2U+Y29tcG9uZW50UmVmLmluc3RhbmNlKVxyXG4gICAgdGhpcy5jdXJyZW50Q29tcG9uZW50ID0gcmVmO1xyXG4gICAgcmVmLmRhdGEgPSBpdGVtLmRhdGE7XHJcbiAgICB0aGlzLmxvYWRlZCA9IGZhbHNlO1xyXG4gICAgcmVmLmNhbGxCYWNrLnN1YnNjcmliZSgoX2RhdGEpPT57dGhpcy52aWV3Q2FsbEJhY2soX2RhdGEpfSk7XHJcbiAgfVxyXG5cclxuICB2aWV3Q2FsbEJhY2soX2RhdGEpe1xyXG4gICAgdGhpcy5sb2FkZWQgPSAoX2RhdGEgJiYgX2RhdGEubG9hZGVkKTsgICAgXHJcbiAgfVxyXG5cclxuICBAT3V0cHV0KCkgZ2V0Qm9va01hcmsoKXtcclxuICAgIGxldCByID0gdGhpcy5jdXJyZW50Q29tcG9uZW50LmdldEJvb2tNYXJrKCk7XHJcbiAgICByLmNoYXB0ZXJJZCA9IHRoaXMuZGF0YS5jaGFwdGVyaWQ7XHJcbiAgICByLnVuaXRJZCA9IHRoaXMuZGF0YS51bml0aWQ7XHJcbiAgICByLmxlc3NvbklkID0gdGhpcy5kYXRhLmxlc3NvbmlkO1xyXG4gICAgci5jdXJyZW50U2xpZGUgPSB0aGlzLmRhdGEuY3VycmVudFNsaWRlO1xyXG5cclxuICAgIGxldCBzbGlkZSA9IHRoaXMuZGF0YS5sZXNzb24uY29udGVudFt0aGlzLmRhdGEuY3VycmVudFNsaWRlXTtcclxuICAgIHIubmFtZSA9IHNsaWRlLm5hbWU7XHJcblxyXG4gICAgcmV0dXJuIHI7XHJcbiAgfVxyXG4gIFxyXG59Il19
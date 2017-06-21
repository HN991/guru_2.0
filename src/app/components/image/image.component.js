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
require("rxjs/Rx");
var ImageComponent = (function () {
    function ImageComponent(http) {
        this.http = http;
        this.imageObj = new Image();
        this.callBack = new core_1.EventEmitter();
    }
    ImageComponent.prototype.ngOnInit = function () {
    };
    ImageComponent.prototype.ngAfterViewInit = function () {
        this.drawImage();
    };
    ImageComponent.prototype.drawImage = function () {
        var _this = this;
        var slide_view_div = document.getElementsByClassName('slide-view')[0];
        var canvas = document.getElementById('image-canvas');
        canvas.width = slide_view_div.clientWidth;
        canvas.height = slide_view_div.clientHeight;
        slide_view_div.addEventListener("resize", function () {
            console.log('resized');
        });
        var context = canvas.getContext('2d');
        context.clearRect(0, 0, canvas.width, canvas.height);
        var _t = this;
        this.imageObj.onload = function () {
            _this.data.loaded = true;
            var wrh = _this.imageObj.width / _this.imageObj.height;
            var newWidth = canvas.width;
            var newHeight = newWidth / wrh;
            if (newHeight > canvas.height) {
                newHeight = canvas.height;
                newWidth = newHeight * wrh;
            }
            var _x = (canvas.width - newWidth) / 2;
            var _y = (canvas.height - newHeight) / 2;
            context.drawImage(_this.imageObj, _x, _y, newWidth, newHeight);
            _t.callBack.emit({ loaded: true });
        };
        this.imageObj.src = this.data.url;
    };
    ImageComponent.prototype.ngOnDestroy = function () {
    };
    ImageComponent.prototype.getBookMark = function () {
        return {
            "data": this.data,
        };
    };
    return ImageComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], ImageComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], ImageComponent.prototype, "callBack", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ImageComponent.prototype, "getBookMark", null);
ImageComponent = __decorate([
    core_1.Component({
        template: "<canvas id=\"image-canvas\" width=\"500\" height=\"500\" style=\"display: block;\"></canvas>"
    }),
    __metadata("design:paramtypes", [http_1.Http])
], ImageComponent);
exports.ImageComponent = ImageComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW1hZ2UuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiaW1hZ2UuY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7O0FBQUEsc0NBQ2lGO0FBQ2pGLHNDQUE2RDtBQUk3RCxtQkFBaUI7QUFLakIsSUFBYSxjQUFjO0lBS3pCLHdCQUFtQixJQUFTO1FBQVQsU0FBSSxHQUFKLElBQUksQ0FBSztRQUg1QixhQUFRLEdBQUcsSUFBSSxLQUFLLEVBQUUsQ0FBQztRQUNiLGFBQVEsR0FBd0IsSUFBSSxtQkFBWSxFQUFFLENBQUM7SUFHN0QsQ0FBQztJQUVELGlDQUFRLEdBQVI7SUFFQSxDQUFDO0lBRUQsd0NBQWUsR0FBZjtRQUNFLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztJQUNuQixDQUFDO0lBRUQsa0NBQVMsR0FBVDtRQUFBLGlCQThCQztRQTdCQyxJQUFJLGNBQWMsR0FBbUMsUUFBUSxDQUFDLHNCQUFzQixDQUFDLFlBQVksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ3RHLElBQUksTUFBTSxHQUF5QyxRQUFRLENBQUMsY0FBYyxDQUFDLGNBQWMsQ0FBQyxDQUFDO1FBQzNGLE1BQU0sQ0FBQyxLQUFLLEdBQUcsY0FBYyxDQUFDLFdBQVcsQ0FBQztRQUMxQyxNQUFNLENBQUMsTUFBTSxHQUFHLGNBQWMsQ0FBQyxZQUFZLENBQUM7UUFDNUMsY0FBYyxDQUFDLGdCQUFnQixDQUFDLFFBQVEsRUFBRTtZQUN4QyxPQUFPLENBQUMsR0FBRyxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQ3pCLENBQUMsQ0FBQyxDQUFDO1FBRUgsSUFBSSxPQUFPLEdBQTRCLE1BQU0sQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDL0QsT0FBTyxDQUFDLFNBQVMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxLQUFLLEVBQUUsTUFBTSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBRXJELElBQUksRUFBRSxHQUFHLElBQUksQ0FBQztRQUVkLElBQUksQ0FBQyxRQUFRLENBQUMsTUFBTSxHQUFHO1lBQ3JCLEtBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQztZQUN4QixJQUFJLEdBQUcsR0FBRyxLQUFJLENBQUMsUUFBUSxDQUFDLEtBQUssR0FBRyxLQUFJLENBQUMsUUFBUSxDQUFDLE1BQU0sQ0FBQztZQUNyRCxJQUFJLFFBQVEsR0FBRyxNQUFNLENBQUMsS0FBSyxDQUFDO1lBQzVCLElBQUksU0FBUyxHQUFHLFFBQVEsR0FBRyxHQUFHLENBQUM7WUFDL0IsRUFBRSxDQUFDLENBQUMsU0FBUyxHQUFHLE1BQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO2dCQUM1QixTQUFTLEdBQUcsTUFBTSxDQUFDLE1BQU0sQ0FBQztnQkFDMUIsUUFBUSxHQUFHLFNBQVMsR0FBQyxHQUFHLENBQUM7WUFDN0IsQ0FBQztZQUNELElBQUksRUFBRSxHQUFHLENBQUMsTUFBTSxDQUFDLEtBQUssR0FBQyxRQUFRLENBQUMsR0FBQyxDQUFDLENBQUM7WUFDbkMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFDLFNBQVMsQ0FBQyxHQUFDLENBQUMsQ0FBQztZQUNyQyxPQUFPLENBQUMsU0FBUyxDQUFDLEtBQUksQ0FBQyxRQUFRLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxRQUFRLEVBQUUsU0FBUyxDQUFDLENBQUM7WUFFOUQsRUFBRSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsRUFBQyxNQUFNLEVBQUMsSUFBSSxFQUFDLENBQUMsQ0FBQztRQUNsQyxDQUFDLENBQUM7UUFDRixJQUFJLENBQUMsUUFBUSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQztJQUNwQyxDQUFDO0lBRUQsb0NBQVcsR0FBWDtJQUNBLENBQUM7SUFHUyxvQ0FBVyxHQUFYO1FBQ1IsTUFBTSxDQUFDO1lBQ0wsTUFBTSxFQUFLLElBQUksQ0FBQyxJQUFJO1NBQ3JCLENBQUM7SUFDSixDQUFDO0lBQ0gscUJBQUM7QUFBRCxDQUFDLEFBekRELElBeURDO0FBeERVO0lBQVIsWUFBSyxFQUFFOzs0Q0FBVztBQUVUO0lBQVQsYUFBTSxFQUFFOzhCQUFVLG1CQUFZO2dEQUE4QjtBQWlEbkQ7SUFBVCxhQUFNLEVBQUU7Ozs7aURBSVI7QUF4RFUsY0FBYztJQUgxQixnQkFBUyxDQUFDO1FBQ1QsUUFBUSxFQUFFLDhGQUFzRjtLQUNqRyxDQUFDO3FDQU13QixXQUFJO0dBTGpCLGNBQWMsQ0F5RDFCO0FBekRZLHdDQUFjIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tcG9uZW50LCBJbnB1dCwgT3V0cHV0LCBFdmVudEVtaXR0ZXIsXHJcbiAgQWZ0ZXJWaWV3SW5pdCwgT25EZXN0cm95LCBWaWV3Q2hpbGQsIEVsZW1lbnRSZWYsIE9uSW5pdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBIZWFkZXJzLCBIdHRwIH0gICAgICAgICAgICAgICAgZnJvbSAnQGFuZ3VsYXIvaHR0cCc7XHJcblxyXG5pbXBvcnQgeyBDb250ZW50Q29tcG9uZW50SW50ZXJmYWNlLCBDb250ZW50RGlyZWN0aXZlLCBDb250ZW50SXRlbSB9ICAgIGZyb20gJy4uL2NvbnRlbnRzJztcclxuXHJcbmltcG9ydCAncnhqcy9SeCc7XHJcblxyXG5AQ29tcG9uZW50KHtcclxuICB0ZW1wbGF0ZTogYDxjYW52YXMgaWQ9XCJpbWFnZS1jYW52YXNcIiB3aWR0aD1cIjUwMFwiIGhlaWdodD1cIjUwMFwiIHN0eWxlPVwiZGlzcGxheTogYmxvY2s7XCI+PC9jYW52YXM+YFxyXG59KVxyXG5leHBvcnQgY2xhc3MgSW1hZ2VDb21wb25lbnQgaW1wbGVtZW50cyBDb250ZW50Q29tcG9uZW50SW50ZXJmYWNlLCBBZnRlclZpZXdJbml0LCBPbkRlc3Ryb3ksIE9uSW5pdCB7XHJcbiAgQElucHV0KCkgZGF0YTogYW55O1xyXG4gIGltYWdlT2JqID0gbmV3IEltYWdlKCk7XHJcbiAgQE91dHB1dCgpIGNhbGxCYWNrOkV2ZW50RW1pdHRlcjxPYmplY3Q+ID0gbmV3IEV2ZW50RW1pdHRlcigpO1xyXG5cclxuICBjb25zdHJ1Y3RvcihwdWJsaWMgaHR0cDpIdHRwKXsgXHJcbiAgfVxyXG5cclxuICBuZ09uSW5pdCgpIHtcclxuICAgIC8vdGhpcy5kcmF3SW1hZ2UoKTtcclxuICB9XHJcblxyXG4gIG5nQWZ0ZXJWaWV3SW5pdCgpIHtcclxuICAgIHRoaXMuZHJhd0ltYWdlKCk7XHJcbiAgfVxyXG5cclxuICBkcmF3SW1hZ2UoKXsgICAgXHJcbiAgICBsZXQgc2xpZGVfdmlld19kaXY6IEhUTUxEaXZFbGVtZW50ID0gPEhUTUxEaXZFbGVtZW50PmRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoJ3NsaWRlLXZpZXcnKVswXTtcclxuICAgIGxldCBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50ID0gPEhUTUxDYW52YXNFbGVtZW50PmRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbWFnZS1jYW52YXMnKTtcclxuICAgIGNhbnZhcy53aWR0aCA9IHNsaWRlX3ZpZXdfZGl2LmNsaWVudFdpZHRoO1xyXG4gICAgY2FudmFzLmhlaWdodCA9IHNsaWRlX3ZpZXdfZGl2LmNsaWVudEhlaWdodDtcclxuICAgIHNsaWRlX3ZpZXdfZGl2LmFkZEV2ZW50TGlzdGVuZXIoXCJyZXNpemVcIiwgZnVuY3Rpb24oKXtcclxuICAgICAgY29uc29sZS5sb2coJ3Jlc2l6ZWQnKTtcclxuICAgIH0pO1xyXG4gICAgXHJcbiAgICBsZXQgY29udGV4dDpDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQgPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcclxuICAgIGNvbnRleHQuY2xlYXJSZWN0KDAsIDAsIGNhbnZhcy53aWR0aCwgY2FudmFzLmhlaWdodCk7XHJcbiAgICBcclxuICAgIHZhciBfdCA9IHRoaXM7XHJcblxyXG4gICAgdGhpcy5pbWFnZU9iai5vbmxvYWQgPSAoKSA9PiB7XHJcbiAgICAgIHRoaXMuZGF0YS5sb2FkZWQgPSB0cnVlO1xyXG4gICAgICBsZXQgd3JoID0gdGhpcy5pbWFnZU9iai53aWR0aCAvIHRoaXMuaW1hZ2VPYmouaGVpZ2h0O1xyXG4gICAgICBsZXQgbmV3V2lkdGggPSBjYW52YXMud2lkdGg7XHJcbiAgICAgIGxldCBuZXdIZWlnaHQgPSBuZXdXaWR0aCAvIHdyaDtcclxuICAgICAgaWYgKG5ld0hlaWdodCA+IGNhbnZhcy5oZWlnaHQpIHtcclxuICAgICAgICAgIG5ld0hlaWdodCA9IGNhbnZhcy5oZWlnaHQ7XHJcbiAgICAgICAgICBuZXdXaWR0aCA9IG5ld0hlaWdodCp3cmg7XHJcbiAgICAgIH1cclxuICAgICAgbGV0IF94ID0gKGNhbnZhcy53aWR0aC1uZXdXaWR0aCkvMjtcclxuICAgICAgbGV0IF95ID0gKGNhbnZhcy5oZWlnaHQtbmV3SGVpZ2h0KS8yO1xyXG4gICAgICBjb250ZXh0LmRyYXdJbWFnZSh0aGlzLmltYWdlT2JqLCBfeCwgX3ksIG5ld1dpZHRoLCBuZXdIZWlnaHQpO1xyXG5cclxuICAgICAgX3QuY2FsbEJhY2suZW1pdCh7bG9hZGVkOnRydWV9KTtcclxuICAgIH07XHJcbiAgICB0aGlzLmltYWdlT2JqLnNyYyA9IHRoaXMuZGF0YS51cmw7XHJcbiAgfVxyXG5cclxuICBuZ09uRGVzdHJveSgpIHtcclxuICB9XHJcblxyXG5cclxuICBAT3V0cHV0KCkgZ2V0Qm9va01hcmsoKXtcclxuICAgIHJldHVybiB7XHJcbiAgICAgIFwiZGF0YVwiICAgIDp0aGlzLmRhdGEsXHJcbiAgICB9O1xyXG4gIH1cclxufVxyXG4iXX0=
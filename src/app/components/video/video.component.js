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
var core_2 = require("videogular2/core");
require("rxjs/Rx");
var VideoComponent = (function () {
    function VideoComponent(http) {
        this.http = http;
        this.sources = {};
        this.callBack = new core_1.EventEmitter();
    }
    VideoComponent.prototype.ngOnInit = function () {
        this.sources = this.data.sources;
        var _t = this;
        var slide_view_div = document.getElementsByClassName('slide-view')[0];
        var video = document.getElementsByTagName('video')[0];
        video.width = slide_view_div.clientWidth;
        video.height = slide_view_div.clientHeight;
        video.addEventListener('loadeddata', function () {
            _t.callBack.emit({ loaded: true });
        }, false);
    };
    VideoComponent.prototype.ngOnDestroy = function () {
    };
    VideoComponent.prototype.getBookMark = function () {
        return {
            "duration": this.player.api.duration,
            "currentTime": this.player.api.currentTime,
            "volume": this.player.api.volume,
        };
    };
    return VideoComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], VideoComponent.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], VideoComponent.prototype, "callBack", void 0);
__decorate([
    core_1.ViewChild('player'),
    __metadata("design:type", core_2.VgPlayer)
], VideoComponent.prototype, "player", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VideoComponent.prototype, "getBookMark", null);
VideoComponent = __decorate([
    core_1.Component({
        templateUrl: 'video.component.html',
        styleUrls: ['./video.component.scss']
    }),
    __metadata("design:paramtypes", [http_1.Http])
], VideoComponent);
exports.VideoComponent = VideoComponent;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlkZW8uY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsidmlkZW8uY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7O0FBQUEsc0NBQ2lGO0FBQ2pGLHNDQUE2RDtBQUM3RCx5Q0FBMEU7QUFHMUUsbUJBQWlCO0FBTWpCLElBQWEsY0FBYztJQU96Qix3QkFBbUIsSUFBUztRQUFULFNBQUksR0FBSixJQUFJLENBQUs7UUFMNUIsWUFBTyxHQUFPLEVBQUUsQ0FBQztRQUNQLGFBQVEsR0FBd0IsSUFBSSxtQkFBWSxFQUFFLENBQUM7SUFLN0QsQ0FBQztJQUVELGlDQUFRLEdBQVI7UUFDRSxJQUFJLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDO1FBQ2pDLElBQUksRUFBRSxHQUFHLElBQUksQ0FBQztRQUVkLElBQUksY0FBYyxHQUFtQyxRQUFRLENBQUMsc0JBQXNCLENBQUMsWUFBWSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDdEcsSUFBSSxLQUFLLEdBQXVDLFFBQVEsQ0FBQyxvQkFBb0IsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUMxRixLQUFLLENBQUMsS0FBSyxHQUFHLGNBQWMsQ0FBQyxXQUFXLENBQUM7UUFDekMsS0FBSyxDQUFDLE1BQU0sR0FBRyxjQUFjLENBQUMsWUFBWSxDQUFDO1FBQzNDLEtBQUssQ0FBQyxnQkFBZ0IsQ0FBQyxZQUFZLEVBQUU7WUFDakMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsRUFBQyxNQUFNLEVBQUMsSUFBSSxFQUFDLENBQUMsQ0FBQztRQUNwQyxDQUFDLEVBQUUsS0FBSyxDQUFDLENBQUM7SUFHWixDQUFDO0lBRUQsb0NBQVcsR0FBWDtJQUNBLENBQUM7SUFFUyxvQ0FBVyxHQUFYO1FBQ1IsTUFBTSxDQUFDO1lBQ0wsVUFBVSxFQUFLLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLFFBQVE7WUFDdkMsYUFBYSxFQUFFLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLFdBQVc7WUFDMUMsUUFBUSxFQUFPLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLE1BQU07U0FDdEMsQ0FBQztJQUNKLENBQUM7SUFDSCxxQkFBQztBQUFELENBQUMsQUFuQ0QsSUFtQ0M7QUFsQ1U7SUFBUixZQUFLLEVBQUU7OzRDQUFXO0FBRVQ7SUFBVCxhQUFNLEVBQUU7OEJBQVUsbUJBQVk7Z0RBQThCO0FBRXhDO0lBQXBCLGdCQUFTLENBQUMsUUFBUSxDQUFDOzhCQUFRLGVBQVE7OENBQUM7QUF1QjNCO0lBQVQsYUFBTSxFQUFFOzs7O2lEQU1SO0FBbENVLGNBQWM7SUFKMUIsZ0JBQVMsQ0FBQztRQUNULFdBQVcsRUFBRSxzQkFBc0I7UUFDbkMsU0FBUyxFQUFFLENBQUMsd0JBQXdCLENBQUM7S0FDdEMsQ0FBQztxQ0FRd0IsV0FBSTtHQVBqQixjQUFjLENBbUMxQjtBQW5DWSx3Q0FBYyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbXBvbmVudCwgSW5wdXQsIE91dHB1dCwgRXZlbnRFbWl0dGVyLFxyXG4gIE9uSW5pdCwgQWZ0ZXJWaWV3SW5pdCwgT25EZXN0cm95LCBWaWV3Q2hpbGQsIEVsZW1lbnRSZWYgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgSGVhZGVycywgSHR0cCB9ICAgICAgICAgICAgICAgIGZyb20gJ0Bhbmd1bGFyL2h0dHAnO1xyXG5pbXBvcnQgeyBWZ0NvcmVNb2R1bGUsIFZnQVBJLCBWZ1BsYXllciwgVmdNZWRpYSB9IGZyb20gJ3ZpZGVvZ3VsYXIyL2NvcmUnO1xyXG5pbXBvcnQgeyBDb250ZW50Q29tcG9uZW50SW50ZXJmYWNlIH0gICAgZnJvbSAnLi4vY29udGVudHMnO1xyXG5cclxuaW1wb3J0ICdyeGpzL1J4JztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHRlbXBsYXRlVXJsOiAndmlkZW8uY29tcG9uZW50Lmh0bWwnLFxyXG4gIHN0eWxlVXJsczogWycuL3ZpZGVvLmNvbXBvbmVudC5zY3NzJ11cclxufSlcclxuZXhwb3J0IGNsYXNzIFZpZGVvQ29tcG9uZW50IGltcGxlbWVudHMgQ29udGVudENvbXBvbmVudEludGVyZmFjZSwgT25EZXN0cm95IHtcclxuICBASW5wdXQoKSBkYXRhOiBhbnk7XHJcbiAgc291cmNlczphbnkgPSB7fTtcclxuICBAT3V0cHV0KCkgY2FsbEJhY2s6RXZlbnRFbWl0dGVyPE9iamVjdD4gPSBuZXcgRXZlbnRFbWl0dGVyKCk7XHJcbiBcclxuICBAVmlld0NoaWxkKCdwbGF5ZXInKSBwbGF5ZXI6VmdQbGF5ZXI7XHJcblxyXG4gIGNvbnN0cnVjdG9yKHB1YmxpYyBodHRwOkh0dHApeyBcclxuICB9XHJcblxyXG4gIG5nT25Jbml0KCkge1xyXG4gICAgdGhpcy5zb3VyY2VzID0gdGhpcy5kYXRhLnNvdXJjZXM7XHJcbiAgICB2YXIgX3QgPSB0aGlzO1xyXG5cclxuICAgIGxldCBzbGlkZV92aWV3X2RpdjogSFRNTERpdkVsZW1lbnQgPSA8SFRNTERpdkVsZW1lbnQ+ZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZSgnc2xpZGUtdmlldycpWzBdO1xyXG4gICAgbGV0IHZpZGVvOiBIVE1MVmlkZW9FbGVtZW50ID0gPEhUTUxWaWRlb0VsZW1lbnQ+ZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ3ZpZGVvJylbMF07XHJcbiAgICB2aWRlby53aWR0aCA9IHNsaWRlX3ZpZXdfZGl2LmNsaWVudFdpZHRoO1xyXG4gICAgdmlkZW8uaGVpZ2h0ID0gc2xpZGVfdmlld19kaXYuY2xpZW50SGVpZ2h0O1xyXG4gICAgdmlkZW8uYWRkRXZlbnRMaXN0ZW5lcignbG9hZGVkZGF0YScsIGZ1bmN0aW9uKCkge1xyXG4gICAgICAgIF90LmNhbGxCYWNrLmVtaXQoe2xvYWRlZDp0cnVlfSk7XHJcbiAgICB9LCBmYWxzZSk7XHJcblxyXG5cclxuICB9XHJcblxyXG4gIG5nT25EZXN0cm95KCkge1xyXG4gIH1cclxuXHJcbiAgQE91dHB1dCgpIGdldEJvb2tNYXJrKCl7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICBcImR1cmF0aW9uXCIgICAgOnRoaXMucGxheWVyLmFwaS5kdXJhdGlvbixcclxuICAgICAgXCJjdXJyZW50VGltZVwiIDp0aGlzLnBsYXllci5hcGkuY3VycmVudFRpbWUsXHJcbiAgICAgIFwidm9sdW1lXCIgICAgICA6dGhpcy5wbGF5ZXIuYXBpLnZvbHVtZSxcclxuICAgIH07XHJcbiAgfVxyXG59XHJcbiJdfQ==
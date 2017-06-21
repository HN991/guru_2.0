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
var script_service_1 = require("../../services/script.service");
require("rxjs/Rx");
require("yuki-createjs");
var html5Component = (function () {
    function html5Component(http, script) {
        this.http = http;
        this.script = script;
        this.callBack = new core_1.EventEmitter();
        var images = images || {};
        var ss = ss || {};
    }
    html5Component.prototype.ngAfterViewInit = function () {
        var _this = this;
        var exportRoot, anim_container, dom_overlay_container, fnStartAnimation;
        var slide_view_div = document.getElementsByClassName('slide-view')[0];
        var canvas = document.getElementById('html5-canvas');
        anim_container = document.getElementById("animation_container");
        dom_overlay_container = document.getElementById("dom_overlay_container");
        canvas.width = slide_view_div.clientWidth;
        canvas.height = slide_view_div.clientHeight - 4;
        this.script.loadScriptInject(this.data.url, "html5" + this.data.id).then(function (data) {
            var _t = _this;
            var _data = _this.data;
            var manifest = lib.properties.manifest;
            window['htmlroot'] = _data.url.substr(0, _data.url.lastIndexOf('/') + 1);
            var len = manifest.length;
            for (var i = 0; i < len; i++) {
                var element = manifest[i];
                var x = element.src;
                var s = x.lastIndexOf("/") + 1;
                var e = x.indexOf("?");
                var elemFile = x.substr(s, e > -1 ? e - s : x.length - s);
                if (element.src.indexOf("http") == -1) {
                    if (elemFile == "anwidget.js")
                        element.src = "assets/sdk/anwidget.js";
                    else if (elemFile == "css.js")
                        element.src = "assets/sdk/ui/css.js";
                    else if (elemFile == "button.js")
                        element.src = "assets/sdk/ui/button.js";
                    else if (elemFile == "checkbox.js")
                        element.src = "assets/sdk/ui/checkbox.js";
                    else if (elemFile == "combobox.js")
                        element.src = "assets/sdk/ui/combobox.js";
                    else if (elemFile == "textinput.js")
                        element.src = "assets/sdk/ui/textinput.js";
                    else if (elemFile == "video.js")
                        element.src = "assets/sdk/ui/video.js";
                    else
                        element.src = _data.url.substr(0, _data.url.lastIndexOf('/') + 1) + element.src;
                }
                else if (element.src.indexOf("jquery") > -1) {
                    manifest.splice(i, 1);
                    i--;
                    len--;
                }
            }
            ;
            lib.properties.manifest = manifest;
            var loader = new createjs.LoadQueue(false);
            loader.installPlugin(createjs.Sound);
            if (lib.properties.manifest.length > 0) {
                loader.addEventListener("fileload", handleFileLoad);
                loader.addEventListener("complete", handleComplete);
                loader.loadManifest(lib.properties.manifest);
            }
            else {
                handleComplete();
            }
            function handleFileLoad(evt) {
                if (evt.item.type == "image") {
                    images[evt.item.id] = evt.result;
                }
            }
            function handleComplete(evt) {
                if (evt === void 0) { evt = null; }
                if (evt != null) {
                    var queue, ssMetadata;
                    queue = evt.target;
                    ssMetadata = lib.ssMetadata;
                    for (var i = 0; i < ssMetadata.length; i++) {
                        ss[ssMetadata[i].name] = new createjs.SpriteSheet({ "images": [queue.getResult(ssMetadata[i].name)], "frames": ssMetadata[i].frames });
                    }
                }
                var func = eval("lib." + _data.call);
                exportRoot = new func();
                stage = new createjs.Stage(canvas);
                _t.stage = stage;
                stage.addChild(exportRoot);
                createjs.Ticker.setFPS(lib.properties.fps);
                createjs.Ticker.addEventListener("tick", stage);
                function makeResponsive(isResp, respDim, isScale, scaleType) {
                    var lastW, lastH, lastS = 1;
                    window.addEventListener('resize', resizeCanvas);
                    resizeCanvas();
                    function resizeCanvas() {
                        var w = lib.properties.width, h = lib.properties.height;
                        var iw = slide_view_div.clientWidth, ih = slide_view_div.clientHeight;
                        var pRatio = window.devicePixelRatio || 1, xRatio = iw / w, yRatio = ih / h, sRatio = 1;
                        if (isResp) {
                            if ((respDim == 'width' && lastW == iw) || (respDim == 'height' && lastH == ih)) {
                                sRatio = lastS;
                            }
                            else if (!isScale) {
                                if (iw < w || ih < h)
                                    sRatio = Math.min(xRatio, yRatio);
                            }
                            else if (scaleType == 1) {
                                sRatio = Math.min(xRatio, yRatio);
                            }
                            else if (scaleType == 2) {
                                sRatio = Math.max(xRatio, yRatio);
                            }
                        }
                        canvas.width = w * pRatio * sRatio;
                        canvas.height = (h * pRatio * sRatio) - 4;
                        canvas.style.width = dom_overlay_container.style.width = w * sRatio + 'px';
                        canvas.style.height = dom_overlay_container.style.height = h * sRatio + 'px';
                        stage.scaleX = pRatio * sRatio;
                        stage.scaleY = pRatio * sRatio;
                        lastW = iw;
                        lastH = ih;
                        lastS = sRatio;
                    }
                }
                makeResponsive(true, 'both', false, 1);
                _t.callBack.emit({ loaded: true });
            }
            function playSound(id, loop) {
                return createjs.Sound.play(id, createjs.Sound.INTERRUPT_EARLY, 0, 0, loop);
            }
        });
    };
    html5Component.prototype.ngOnDestroy = function () {
        var _this = this;
        createjs.Sound.removeAllEventListeners();
        createjs.Sound.removeAllSounds();
        this.script.removeScript("html5" + this.data.id);
        this.stage.enableDOMEvents(false);
        this.stage.removeAllEventListeners();
        createjs.Ticker.removeEventListener("tick", this.stage);
        lib.properties.manifest.forEach(function (element) {
            _this.script.removeReference(element.src);
        });
    };
    html5Component.prototype.getBookMark = function () {
        return {
            "data": this.data,
        };
    };
    return html5Component;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], html5Component.prototype, "data", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], html5Component.prototype, "callBack", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], html5Component.prototype, "getBookMark", null);
html5Component = __decorate([
    core_1.Component({
        selector: 'html5-comp',
        templateUrl: './html5.html',
        styleUrls: ['./html5.scss']
    }),
    __metadata("design:paramtypes", [http_1.Http, script_service_1.Script])
], html5Component);
exports.html5Component = html5Component;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaHRtbDUuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiaHRtbDUuY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7O0FBQUEsc0NBQ3lFO0FBQ3pFLHNDQUE2RDtBQUk3RCxnRUFBNkU7QUFHN0UsbUJBQWlCO0FBQ2pCLHlCQUF1QjtBQWV2QixJQUFhLGNBQWM7SUFLekIsd0JBQW1CLElBQVMsRUFBUyxNQUFhO1FBQS9CLFNBQUksR0FBSixJQUFJLENBQUs7UUFBUyxXQUFNLEdBQU4sTUFBTSxDQUFPO1FBSHhDLGFBQVEsR0FBd0IsSUFBSSxtQkFBWSxFQUFFLENBQUM7UUFJM0QsSUFBSSxNQUFNLEdBQUcsTUFBTSxJQUFFLEVBQUUsQ0FBQztRQUN4QixJQUFJLEVBQUUsR0FBRyxFQUFFLElBQUUsRUFBRSxDQUFBO0lBQ2pCLENBQUM7SUFDRCx3Q0FBZSxHQUFmO1FBQUEsaUJBZ0lDO1FBL0hDLElBQUksVUFBVSxFQUFFLGNBQWMsRUFBRSxxQkFBcUIsRUFBRSxnQkFBZ0IsQ0FBQztRQUV4RSxJQUFJLGNBQWMsR0FBbUMsUUFBUSxDQUFDLHNCQUFzQixDQUFDLFlBQVksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ3RHLElBQUksTUFBTSxHQUF5QyxRQUFRLENBQUMsY0FBYyxDQUFDLGNBQWMsQ0FBQyxDQUFDO1FBRTVGLGNBQWMsR0FBRyxRQUFRLENBQUMsY0FBYyxDQUFDLHFCQUFxQixDQUFDLENBQUM7UUFDaEUscUJBQXFCLEdBQUcsUUFBUSxDQUFDLGNBQWMsQ0FBQyx1QkFBdUIsQ0FBQyxDQUFDO1FBRXhFLE1BQU0sQ0FBQyxLQUFLLEdBQUcsY0FBYyxDQUFDLFdBQVcsQ0FBQztRQUMxQyxNQUFNLENBQUMsTUFBTSxHQUFHLGNBQWMsQ0FBQyxZQUFZLEdBQUMsQ0FBQyxDQUFDO1FBRTlDLElBQUksQ0FBQyxNQUFNLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFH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UyxFQUFFLENBQUMsY0FBYyxDQUFDO0tBQzVCLENBQUM7cUNBTXdCLFdBQUksRUFBZ0IsdUJBQU07R0FMdkMsY0FBYyxDQTZKMUI7QUE3Slksd0NBQWMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21wb25lbnQsIElucHV0LCBPdXRwdXQsIEV2ZW50RW1pdHRlcixcbiAgQWZ0ZXJWaWV3SW5pdCwgT25EZXN0cm95LCBWaWV3Q2hpbGQsIEVsZW1lbnRSZWYgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEhlYWRlcnMsIEh0dHAgfSAgICAgICAgICAgICAgICBmcm9tICdAYW5ndWxhci9odHRwJztcblxuaW1wb3J0IHsgQ29udGVudENvbXBvbmVudEludGVyZmFjZSwgQ29udGVudERpcmVjdGl2ZSwgQ29udGVudEl0ZW0gfSAgICBmcm9tICcuLi9jb250ZW50cyc7XG5cbmltcG9ydCB7IFNjcmlwdCB9ICAgICAgICAgICAgICAgICAgICAgICBmcm9tICcuLi8uLi9zZXJ2aWNlcy9zY3JpcHQuc2VydmljZSc7XG5cbmltcG9ydCAqIGFzICQgZnJvbSAnanF1ZXJ5JztcbmltcG9ydCAncnhqcy9SeCc7XG5pbXBvcnQgJ3l1a2ktY3JlYXRlanMnO1xuLy9pbXBvcnQgJ2NyZWF0ZWpzLWVhc2VsanMnO1xuXG5kZWNsYXJlIHZhciBjcmVhdGVqcztcbmRlY2xhcmUgdmFyIGxpYjtcbmRlY2xhcmUgdmFyIEFkb2JlQW47XG5kZWNsYXJlIHZhciBpbWFnZXM7XG5kZWNsYXJlIHZhciBzcztcbmRlY2xhcmUgdmFyIHN0YWdlO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdodG1sNS1jb21wJyxcbiAgdGVtcGxhdGVVcmw6ICcuL2h0bWw1Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9odG1sNS5zY3NzJ11cbn0pXG5leHBvcnQgY2xhc3MgaHRtbDVDb21wb25lbnQgaW1wbGVtZW50cyBDb250ZW50Q29tcG9uZW50SW50ZXJmYWNlLCBBZnRlclZpZXdJbml0LCBPbkRlc3Ryb3kge1xuICBASW5wdXQoKSBkYXRhOiBhbnk7XG4gIEBPdXRwdXQoKSBjYWxsQmFjazpFdmVudEVtaXR0ZXI8T2JqZWN0PiA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcbiAgc3RhZ2U6YW55O1xuXG4gIGNvbnN0cnVjdG9yKHB1YmxpYyBodHRwOkh0dHAsIHB1YmxpYyBzY3JpcHQ6U2NyaXB0KXsgXG4gICAgdmFyIGltYWdlcyA9IGltYWdlc3x8e307XG4gICAgdmFyIHNzID0gc3N8fHt9XG4gIH1cbiAgbmdBZnRlclZpZXdJbml0KCkge1xuICAgIHZhciBleHBvcnRSb290LCBhbmltX2NvbnRhaW5lciwgZG9tX292ZXJsYXlfY29udGFpbmVyLCBmblN0YXJ0QW5pbWF0aW9uO1xuXG4gICAgdmFyIHNsaWRlX3ZpZXdfZGl2OiBIVE1MRGl2RWxlbWVudCA9IDxIVE1MRGl2RWxlbWVudD5kb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKCdzbGlkZS12aWV3JylbMF07XG4gICAgdmFyIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQgPSA8SFRNTENhbnZhc0VsZW1lbnQ+ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h0bWw1LWNhbnZhcycpO1xuICAgIFxuXHQgIGFuaW1fY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJhbmltYXRpb25fY29udGFpbmVyXCIpO1xuXHQgIGRvbV9vdmVybGF5X2NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZG9tX292ZXJsYXlfY29udGFpbmVyXCIpO1xuXG4gICAgY2FudmFzLndpZHRoID0gc2xpZGVfdmlld19kaXYuY2xpZW50V2lkdGg7XG4gICAgY2FudmFzLmhlaWdodCA9IHNsaWRlX3ZpZXdfZGl2LmNsaWVudEhlaWdodC00O1xuXG4gICAgdGhpcy5zY3JpcHQubG9hZFNjcmlwdEluamVjdCh0aGlzLmRhdGEudXJsLCBcImh0bWw1XCIrdGhpcy5kYXRhLmlkKS50aGVuKGRhdGEgPT4ge1xuICAgICAgLy92YXIgbGliOmFueSA9IGRhdGE7XG4gICAgICB2YXIgX3QgPSB0aGlzO1xuICAgICAgdmFyIF9kYXRhID0gdGhpcy5kYXRhO1xuICAgICAgbGV0IG1hbmlmZXN0ID0gbGliLnByb3BlcnRpZXMubWFuaWZlc3Q7XG5cbiAgICAgIHdpbmRvd1snaHRtbHJvb3QnXSA9IF9kYXRhLnVybC5zdWJzdHIoMCwgX2RhdGEudXJsLmxhc3RJbmRleE9mKCcvJykrMSk7XG5cbiAgICAgIGxldCBsZW4gPSBtYW5pZmVzdC5sZW5ndGg7XG4gICAgICBmb3IobGV0IGk9MDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGxldCBlbGVtZW50OmFueSA9IG1hbmlmZXN0W2ldO1xuXG4gICAgICAgIGxldCB4ID0gZWxlbWVudC5zcmM7XG4gICAgICAgIGxldCBzID0geC5sYXN0SW5kZXhPZihcIi9cIikrMTtcbiAgICAgICAgbGV0IGUgPSB4LmluZGV4T2YoXCI/XCIpO1xuICAgICAgICBsZXQgZWxlbUZpbGUgPSB4LnN1YnN0cihzLCBlPi0xID8gZS1zOiB4Lmxlbmd0aC1zKTtcblxuICAgICAgICBpZiAoZWxlbWVudC5zcmMuaW5kZXhPZihcImh0dHBcIikgPT0gLTEpe1xuICAgICAgICAgIGlmIChlbGVtRmlsZSA9PSBcImFud2lkZ2V0LmpzXCIpXG4gICAgICAgICAgICBlbGVtZW50LnNyYyA9IFwiYXNzZXRzL3Nkay9hbndpZGdldC5qc1wiO1xuICAgICAgICAgIGVsc2UgaWYgKGVsZW1GaWxlID09IFwiY3NzLmpzXCIpXG4gICAgICAgICAgICBlbGVtZW50LnNyYyA9IFwiYXNzZXRzL3Nkay91aS9jc3MuanNcIjtcbiAgICAgICAgICBlbHNlIGlmIChlbGVtRmlsZSA9PSBcImJ1dHRvbi5qc1wiKVxuICAgICAgICAgICAgZWxlbWVudC5zcmMgPSBcImFzc2V0cy9zZGsvdWkvYnV0dG9uLmpzXCI7XG4gICAgICAgICAgZWxzZSBpZiAoZWxlbUZpbGUgPT0gXCJjaGVja2JveC5qc1wiKVxuICAgICAgICAgICAgZWxlbWVudC5zcmMgPSBcImFzc2V0cy9zZGsvdWkvY2hlY2tib3guanNcIjtcbiAgICAgICAgICBlbHNlIGlmIChlbGVtRmlsZSA9PSBcImNvbWJvYm94LmpzXCIpXG4gICAgICAgICAgICBlbGVtZW50LnNyYyA9IFwiYXNzZXRzL3Nkay91aS9jb21ib2JveC5qc1wiO1xuICAgICAgICAgIGVsc2UgaWYgKGVsZW1GaWxlID09IFwidGV4dGlucHV0LmpzXCIpXG4gICAgICAgICAgICBlbGVtZW50LnNyYyA9IFwiYXNzZXRzL3Nkay91aS90ZXh0aW5wdXQuanNcIjtcbiAgICAgICAgICBlbHNlIGlmIChlbGVtRmlsZSA9PSBcInZpZGVvLmpzXCIpXG4gICAgICAgICAgICBlbGVtZW50LnNyYyA9IFwiYXNzZXRzL3Nkay91aS92aWRlby5qc1wiO1xuICAgICAgICAgIGVsc2UgXG4gICAgICAgICAgICBlbGVtZW50LnNyYyA9IF9kYXRhLnVybC5zdWJzdHIoMCwgX2RhdGEudXJsLmxhc3RJbmRleE9mKCcvJykrMSkgKyBlbGVtZW50LnNyYztcbiAgICAgICAgfSBlbHNlIGlmIChlbGVtZW50LnNyYy5pbmRleE9mKFwianF1ZXJ5XCIpID4gLTEpe1xuICAgICAgICAgIG1hbmlmZXN0LnNwbGljZShpLDEpO1xuICAgICAgICAgIGktLTtcbiAgICAgICAgICBsZW4tLTtcbiAgICAgICAgfVxuICAgICAgfTtcbiBcbiAgICAgIGxpYi5wcm9wZXJ0aWVzLm1hbmlmZXN0ID0gbWFuaWZlc3Q7XG5cbiAgICAgIHZhciBsb2FkZXIgPSBuZXcgY3JlYXRlanMuTG9hZFF1ZXVlKGZhbHNlKTtcbiAgICAgIGxvYWRlci5pbnN0YWxsUGx1Z2luKGNyZWF0ZWpzLlNvdW5kKTtcbiAgICAgIGlmIChsaWIucHJvcGVydGllcy5tYW5pZmVzdC5sZW5ndGggPiAwKXtcbiAgICAgICAgbG9hZGVyLmFkZEV2ZW50TGlzdGVuZXIoXCJmaWxlbG9hZFwiLCBoYW5kbGVGaWxlTG9hZCk7XG4gICAgICAgIGxvYWRlci5hZGRFdmVudExpc3RlbmVyKFwiY29tcGxldGVcIiwgaGFuZGxlQ29tcGxldGUpO1xuICAgICAgICBsb2FkZXIubG9hZE1hbmlmZXN0KGxpYi5wcm9wZXJ0aWVzLm1hbmlmZXN0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGhhbmRsZUNvbXBsZXRlKCk7XG4gICAgICB9XG4gICAgICBmdW5jdGlvbiBoYW5kbGVGaWxlTG9hZChldnQpIHtcdFxuICAgICAgICBpZiAoZXZ0Lml0ZW0udHlwZSA9PSBcImltYWdlXCIpIHsgaW1hZ2VzW2V2dC5pdGVtLmlkXSA9IGV2dC5yZXN1bHQ7IH1cdFxuICAgICAgfVxuICAgICAgZnVuY3Rpb24gaGFuZGxlQ29tcGxldGUoZXZ0ID0gbnVsbCkge1xuICAgICAgICBpZiAoZXZ0ICE9IG51bGwpe1xuICAgICAgICAgIHZhciBxdWV1ZSwgc3NNZXRhZGF0YTtcbiAgICAgICAgICBxdWV1ZSA9IGV2dC50YXJnZXQ7XG4gICAgICAgICAgc3NNZXRhZGF0YSA9IGxpYi5zc01ldGFkYXRhO1xuICAgICAgICAgIGZvcihsZXQgaT0wOyBpPHNzTWV0YWRhdGEubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHNzW3NzTWV0YWRhdGFbaV0ubmFtZV0gPSBuZXcgY3JlYXRlanMuU3ByaXRlU2hlZXQoIHtcImltYWdlc1wiOiBbcXVldWUuZ2V0UmVzdWx0KHNzTWV0YWRhdGFbaV0ubmFtZSldLCBcImZyYW1lc1wiOiBzc01ldGFkYXRhW2ldLmZyYW1lc30gKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgbGV0IGZ1bmMgPSBldmFsKFwibGliLlwiK19kYXRhLmNhbGwpO1xuICAgICAgICBleHBvcnRSb290ID0gbmV3IGZ1bmMoKTtcbiAgICAgICAgc3RhZ2UgPSBuZXcgY3JlYXRlanMuU3RhZ2UoY2FudmFzKTtcbiAgICAgICAgX3Quc3RhZ2UgPSBzdGFnZTtcbiAgICAgICAgc3RhZ2UuYWRkQ2hpbGQoZXhwb3J0Um9vdCk7XHRcbiAgICAgICAgLy9SZWdpc3RlcnMgdGhlIFwidGlja1wiIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgICBjcmVhdGVqcy5UaWNrZXIuc2V0RlBTKGxpYi5wcm9wZXJ0aWVzLmZwcyk7XG4gICAgICAgIGNyZWF0ZWpzLlRpY2tlci5hZGRFdmVudExpc3RlbmVyKFwidGlja1wiLCBzdGFnZSk7XG5cbiAgICAgICAgZnVuY3Rpb24gbWFrZVJlc3BvbnNpdmUoaXNSZXNwLCByZXNwRGltLCBpc1NjYWxlLCBzY2FsZVR5cGUpIHtcbiAgICAgICAgICBsZXQgbGFzdFcsIGxhc3RILCBsYXN0Uz0xO1x0XHRcbiAgICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgcmVzaXplQ2FudmFzKTtcdFx0XG4gICAgICAgICAgcmVzaXplQ2FudmFzKCk7XHRcdFxuICAgICAgICAgIGZ1bmN0aW9uIHJlc2l6ZUNhbnZhcygpIHtcdFx0XHRcbiAgICAgICAgICAgIHZhciB3ID0gbGliLnByb3BlcnRpZXMud2lkdGgsIGggPSBsaWIucHJvcGVydGllcy5oZWlnaHQ7XHRcdFx0XG4gICAgICAgICAgICB2YXIgaXcgPSBzbGlkZV92aWV3X2Rpdi5jbGllbnRXaWR0aCwgaWg9c2xpZGVfdmlld19kaXYuY2xpZW50SGVpZ2h0O1x0XHRcdFxuICAgICAgICAgICAgdmFyIHBSYXRpbyA9IHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIHhSYXRpbz1pdy93LCB5UmF0aW89aWgvaCwgc1JhdGlvPTE7XHRcdFx0XG4gICAgICAgICAgICBpZihpc1Jlc3ApIHsgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgIGlmKChyZXNwRGltPT0nd2lkdGgnJiZsYXN0Vz09aXcpIHx8IChyZXNwRGltPT0naGVpZ2h0JyYmbGFzdEg9PWloKSkgeyAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgc1JhdGlvID0gbGFzdFM7ICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICB9XHRcdFx0XHRcbiAgICAgICAgICAgICAgZWxzZSBpZighaXNTY2FsZSkge1x0XHRcdFx0XHRcbiAgICAgICAgICAgICAgICBpZihpdzx3IHx8IGloPGgpXHRcdFx0XHRcdFx0XG4gICAgICAgICAgICAgICAgICBzUmF0aW8gPSBNYXRoLm1pbih4UmF0aW8sIHlSYXRpbyk7XHRcdFx0XHRcbiAgICAgICAgICAgICAgfVx0XHRcdFx0XG4gICAgICAgICAgICAgIGVsc2UgaWYoc2NhbGVUeXBlPT0xKSB7XHRcdFx0XHRcdFxuICAgICAgICAgICAgICAgIHNSYXRpbyA9IE1hdGgubWluKHhSYXRpbywgeVJhdGlvKTtcdFx0XHRcdFxuICAgICAgICAgICAgICB9XHRcdFx0XHRcbiAgICAgICAgICAgICAgZWxzZSBpZihzY2FsZVR5cGU9PTIpIHtcdFx0XHRcdFx0XG4gICAgICAgICAgICAgICAgc1JhdGlvID0gTWF0aC5tYXgoeFJhdGlvLCB5UmF0aW8pO1x0XHRcdFx0XG4gICAgICAgICAgICAgIH1cdFx0XHRcbiAgICAgICAgICAgIH1cdFx0XHRcbiAgICAgICAgICAgIGNhbnZhcy53aWR0aCA9IHcqcFJhdGlvKnNSYXRpbztcdFx0XHRcbiAgICAgICAgICAgIGNhbnZhcy5oZWlnaHQgPSAoaCpwUmF0aW8qc1JhdGlvKS00O1xuICAgICAgICAgICAgY2FudmFzLnN0eWxlLndpZHRoID0gZG9tX292ZXJsYXlfY29udGFpbmVyLnN0eWxlLndpZHRoID0gdypzUmF0aW8rJ3B4JztcdFx0XHRcdFxuICAgICAgICAgICAgY2FudmFzLnN0eWxlLmhlaWdodCA9IGRvbV9vdmVybGF5X2NvbnRhaW5lci5zdHlsZS5oZWlnaHQgPSBoKnNSYXRpbysncHgnO1xuICAgICAgICAgICAgc3RhZ2Uuc2NhbGVYID0gcFJhdGlvKnNSYXRpbztcdFx0XHRcbiAgICAgICAgICAgIHN0YWdlLnNjYWxlWSA9IHBSYXRpbypzUmF0aW87XHRcdFx0XG4gICAgICAgICAgICBsYXN0VyA9IGl3OyBsYXN0SCA9IGloOyBsYXN0UyA9IHNSYXRpbztcdFx0XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIG1ha2VSZXNwb25zaXZlKHRydWUsJ2JvdGgnLGZhbHNlLDEpO1xuXG4gICAgICAgIF90LmNhbGxCYWNrLmVtaXQoe2xvYWRlZDp0cnVlfSk7XG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIHBsYXlTb3VuZChpZCwgbG9vcCkge1xuICAgICAgICByZXR1cm4gY3JlYXRlanMuU291bmQucGxheShpZCwgY3JlYXRlanMuU291bmQuSU5URVJSVVBUX0VBUkxZLCAwLCAwLCBsb29wKTtcbiAgICAgIH1cblxuICAgIH0pXG4gIH1cblxuICBuZ09uRGVzdHJveSgpIHtcbiAgICBjcmVhdGVqcy5Tb3VuZC5yZW1vdmVBbGxFdmVudExpc3RlbmVycygpO1xuICAgIGNyZWF0ZWpzLlNvdW5kLnJlbW92ZUFsbFNvdW5kcygpO1xuICAgIHRoaXMuc2NyaXB0LnJlbW92ZVNjcmlwdChcImh0bWw1XCIrdGhpcy5kYXRhLmlkKTtcbiAgICB0aGlzLnN0YWdlLmVuYWJsZURPTUV2ZW50cyhmYWxzZSk7XG4gICAgdGhpcy5zdGFnZS5yZW1vdmVBbGxFdmVudExpc3RlbmVycygpO1xuICAgIGNyZWF0ZWpzLlRpY2tlci5yZW1vdmVFdmVudExpc3RlbmVyKFwidGlja1wiLCB0aGlzLnN0YWdlKTtcbiAgICBsaWIucHJvcGVydGllcy5tYW5pZmVzdC5mb3JFYWNoKGVsZW1lbnQgPT4ge1xuICAgICAgdGhpcy5zY3JpcHQucmVtb3ZlUmVmZXJlbmNlKGVsZW1lbnQuc3JjKTtcbiAgICB9KTtcbiAgfVxuXG4gIFxuICBAT3V0cHV0KCkgZ2V0Qm9va01hcmsoKXtcbiAgICByZXR1cm4ge1xuICAgICAgXCJkYXRhXCIgICAgOnRoaXMuZGF0YSxcbiAgICB9O1xuICB9XG59XG4iXX0=
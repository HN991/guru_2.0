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
var Script = (function () {
    function Script(http) {
        this.http = http;
    }
    Script.prototype.removeReference = function (filename, filetype) {
        if (filetype === void 0) { filetype = "js"; }
        var targetelement = (filetype == "js") ? "script" : (filetype == "css") ? "link" : "none";
        var targetattr = (filetype == "js") ? "src" : (filetype == "css") ? "href" : "none";
        var allsuspects = document.getElementsByTagName(targetelement);
        for (var i = allsuspects.length; i >= 0; i--) {
            if (allsuspects[i] && allsuspects[i].getAttribute(targetattr) != null && allsuspects[i].getAttribute(targetattr).indexOf(filename) != -1)
                allsuspects[i].parentNode.removeChild(allsuspects[i]);
        }
    };
    Script.prototype.removeScript = function (name) {
        var elem = document.getElementById(name);
        elem.parentNode.removeChild(elem);
    };
    Script.prototype.loadScriptInject = function (src, id) {
        return new Promise(function (resolve, reject) {
            var script = document.createElement('script');
            script.type = 'text/javascript';
            script.id = id;
            script.src = src;
            if (script.readyState) {
                script.onreadystatechange = function () {
                    if (script.readyState === "loaded" || script.readyState === "complete") {
                        script.onreadystatechange = null;
                        resolve({ script: name, loaded: true, status: 'Loaded' });
                    }
                };
            }
            else {
                script.onload = function () {
                    resolve({ script: name, loaded: true, status: 'Loaded' });
                };
            }
            script.onerror = function (error) { return resolve({ script: name, loaded: false, status: 'Loaded' }); };
            document.getElementsByTagName('scriptloader')[0].innerHTML = "";
            document.getElementsByTagName('scriptloader')[0].appendChild(script);
        });
    };
    return Script;
}());
Script = __decorate([
    core_1.Injectable(),
    __metadata("design:paramtypes", [http_1.Http])
], Script);
exports.Script = Script;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyaXB0LnNlcnZpY2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJzY3JpcHQuc2VydmljZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUF5QztBQUN6QyxzQ0FBOEM7QUFLOUMsSUFBYSxNQUFNO0lBQ2YsZ0JBQW9CLElBQVM7UUFBVCxTQUFJLEdBQUosSUFBSSxDQUFLO0lBQUcsQ0FBQztJQUVqQyxnQ0FBZSxHQUFmLFVBQWdCLFFBQVEsRUFBRSxRQUFhO1FBQWIseUJBQUEsRUFBQSxlQUFhO1FBQ25DLElBQUksYUFBYSxHQUFDLENBQUMsUUFBUSxJQUFFLElBQUksQ0FBQyxHQUFFLFFBQVEsR0FBRyxDQUFDLFFBQVEsSUFBRSxLQUFLLENBQUMsR0FBRSxNQUFNLEdBQUcsTUFBTSxDQUFBO1FBQ2pGLElBQUksVUFBVSxHQUFDLENBQUMsUUFBUSxJQUFFLElBQUksQ0FBQyxHQUFFLEtBQUssR0FBRyxDQUFDLFFBQVEsSUFBRSxLQUFLLENBQUMsR0FBRSxNQUFNLEdBQUcsTUFBTSxDQUFBO1FBQzNFLElBQUksV0FBVyxHQUFDLFFBQVEsQ0FBQyxvQkFBb0IsQ0FBQyxhQUFhLENBQUMsQ0FBQTtRQUM1RCxHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBQyxXQUFXLENBQUMsTUFBTSxFQUFFLENBQUMsSUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUMsQ0FBQztZQUMxQyxFQUFFLENBQUMsQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDLElBQUksV0FBVyxDQUFDLENBQUMsQ0FBQyxDQUFDLFlBQVksQ0FBQyxVQUFVLENBQUMsSUFBRSxJQUFJLElBQUksV0FBVyxDQUFDLENBQUMsQ0FBQyxDQUFDLFlBQVksQ0FBQyxVQUFVLENBQUMsQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLElBQUUsQ0FBQyxDQUFDLENBQUM7Z0JBQ2pJLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsV0FBVyxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFBO1FBQ3pELENBQUM7SUFDTCxDQUFDO0lBQ0QsNkJBQVksR0FBWixVQUFhLElBQVk7UUFDckIsSUFBSSxJQUFJLEdBQUMsUUFBUSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUN2QyxJQUFJLENBQUMsVUFBVSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUN0QyxDQUFDO0lBQ0QsaUNBQWdCLEdBQWhCLFVBQWlCLEdBQVcsRUFBRSxFQUFVO1FBQ3BDLE1BQU0sQ0FBQyxJQUFJLE9BQU8sQ0FBQyxVQUFDLE9BQU8sRUFBRSxNQUFNO1lBRS9CLElBQUksTUFBTSxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLENBQUM7WUFDOUMsTUFBTSxDQUFDLElBQUksR0FBRyxpQkFBaUIsQ0FBQztZQUNoQyxNQUFNLENBQUMsRUFBRSxHQUFJLEVBQUUsQ0FBQztZQUNoQixNQUFNLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQztZQUNqQixFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQztnQkFDcEIsTUFBTSxDQUFDLGtCQUFrQixHQUFHO29CQUN4QixFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsVUFBVSxLQUFLLFFBQVEsSUFBSSxNQUFNLENBQUMsVUFBVSxLQUFLLFVBQVUsQ0FBQyxDQUFDLENBQUM7d0JBQ3JFLE1BQU0sQ0FBQyxrQkFBa0IsR0FBRyxJQUFJLENBQUM7d0JBQ2pDLE9BQU8sQ0FBQyxFQUFDLE1BQU0sRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxNQUFNLEVBQUUsUUFBUSxFQUFDLENBQUMsQ0FBQztvQkFDNUQsQ0FBQztnQkFDTCxDQUFDLENBQUM7WUFDTixDQUFDO1lBQUMsSUFBSSxDQUFDLENBQUM7Z0JBQ0osTUFBTSxDQUFDLE1BQU0sR0FBRztvQkFDWixPQUFPLENBQUMsRUFBQyxNQUFNLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBQyxDQUFDLENBQUM7Z0JBQzVELENBQUMsQ0FBQztZQUNOLENBQUM7WUFDRCxNQUFNLENBQUMsT0FBTyxHQUFHLFVBQUMsS0FBVSxJQUFLLE9BQUEsT0FBTyxDQUFDLEVBQUMsTUFBTSxFQUFFLElBQUksRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUMsQ0FBQyxFQUF4RCxDQUF3RCxDQUFDO1lBQzFGLFFBQVEsQ0FBQyxvQkFBb0IsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxTQUFTLEdBQUcsRUFBRSxDQUFDO1lBQ2hFLFFBQVEsQ0FBQyxvQkFBb0IsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDekUsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRUwsYUFBQztBQUFELENBQUMsQUF6Q0QsSUF5Q0M7QUF6Q1ksTUFBTTtJQURsQixpQkFBVSxFQUFFO3FDQUVnQixXQUFJO0dBRHBCLE1BQU0sQ0F5Q2xCO0FBekNZLHdCQUFNIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtJbmplY3RhYmxlfSBmcm9tIFwiQGFuZ3VsYXIvY29yZVwiO1xyXG5pbXBvcnQgeyBIZWFkZXJzLCBIdHRwIH0gZnJvbSAnQGFuZ3VsYXIvaHR0cCc7XHJcblxyXG5kZWNsYXJlIHZhciBkb2N1bWVudDogYW55O1xyXG5cclxuQEluamVjdGFibGUoKVxyXG5leHBvcnQgY2xhc3MgU2NyaXB0IHtcclxuICAgIGNvbnN0cnVjdG9yKHByaXZhdGUgaHR0cDpIdHRwKSB7fVxyXG5cclxuICAgIHJlbW92ZVJlZmVyZW5jZShmaWxlbmFtZSwgZmlsZXR5cGU9XCJqc1wiKXtcclxuICAgICAgICB2YXIgdGFyZ2V0ZWxlbWVudD0oZmlsZXR5cGU9PVwianNcIik/IFwic2NyaXB0XCIgOiAoZmlsZXR5cGU9PVwiY3NzXCIpPyBcImxpbmtcIiA6IFwibm9uZVwiIC8vZGV0ZXJtaW5lIGVsZW1lbnQgdHlwZSB0byBjcmVhdGUgbm9kZWxpc3QgZnJvbVxyXG4gICAgICAgIHZhciB0YXJnZXRhdHRyPShmaWxldHlwZT09XCJqc1wiKT8gXCJzcmNcIiA6IChmaWxldHlwZT09XCJjc3NcIik/IFwiaHJlZlwiIDogXCJub25lXCIgLy9kZXRlcm1pbmUgY29ycmVzcG9uZGluZyBhdHRyaWJ1dGUgdG8gdGVzdCBmb3JcclxuICAgICAgICB2YXIgYWxsc3VzcGVjdHM9ZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUodGFyZ2V0ZWxlbWVudClcclxuICAgICAgICBmb3IgKHZhciBpPWFsbHN1c3BlY3RzLmxlbmd0aDsgaT49MDsgaS0tKXsgLy9zZWFyY2ggYmFja3dhcmRzIHdpdGhpbiBub2RlbGlzdCBmb3IgbWF0Y2hpbmcgZWxlbWVudHMgdG8gcmVtb3ZlXHJcbiAgICAgICAgaWYgKGFsbHN1c3BlY3RzW2ldICYmIGFsbHN1c3BlY3RzW2ldLmdldEF0dHJpYnV0ZSh0YXJnZXRhdHRyKSE9bnVsbCAmJiBhbGxzdXNwZWN0c1tpXS5nZXRBdHRyaWJ1dGUodGFyZ2V0YXR0cikuaW5kZXhPZihmaWxlbmFtZSkhPS0xKVxyXG4gICAgICAgICAgICBhbGxzdXNwZWN0c1tpXS5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKGFsbHN1c3BlY3RzW2ldKSAvL3JlbW92ZSBlbGVtZW50IGJ5IGNhbGxpbmcgcGFyZW50Tm9kZS5yZW1vdmVDaGlsZCgpXHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgcmVtb3ZlU2NyaXB0KG5hbWU6IHN0cmluZykge1xyXG4gICAgICAgIGxldCBlbGVtPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKG5hbWUpO1xyXG4gICAgICAgIGVsZW0ucGFyZW50Tm9kZS5yZW1vdmVDaGlsZChlbGVtKTtcclxuICAgIH1cclxuICAgIGxvYWRTY3JpcHRJbmplY3Qoc3JjOiBzdHJpbmcsIGlkOiBzdHJpbmcpIHtcclxuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xyXG4gICAgICAgICAgICAvL2xvYWQgc2NyaXB0XHJcbiAgICAgICAgICAgIGxldCBzY3JpcHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzY3JpcHQnKTtcclxuICAgICAgICAgICAgc2NyaXB0LnR5cGUgPSAndGV4dC9qYXZhc2NyaXB0JztcclxuICAgICAgICAgICAgc2NyaXB0LmlkICA9IGlkO1xyXG4gICAgICAgICAgICBzY3JpcHQuc3JjID0gc3JjO1xyXG4gICAgICAgICAgICBpZiAoc2NyaXB0LnJlYWR5U3RhdGUpIHsgIC8vSUVcclxuICAgICAgICAgICAgICAgIHNjcmlwdC5vbnJlYWR5c3RhdGVjaGFuZ2UgPSAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHNjcmlwdC5yZWFkeVN0YXRlID09PSBcImxvYWRlZFwiIHx8IHNjcmlwdC5yZWFkeVN0YXRlID09PSBcImNvbXBsZXRlXCIpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgc2NyaXB0Lm9ucmVhZHlzdGF0ZWNoYW5nZSA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoe3NjcmlwdDogbmFtZSwgbG9hZGVkOiB0cnVlLCBzdGF0dXM6ICdMb2FkZWQnfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgfSBlbHNlIHsgIC8vT3RoZXJzXHJcbiAgICAgICAgICAgICAgICBzY3JpcHQub25sb2FkID0gKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoe3NjcmlwdDogbmFtZSwgbG9hZGVkOiB0cnVlLCBzdGF0dXM6ICdMb2FkZWQnfSk7XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHNjcmlwdC5vbmVycm9yID0gKGVycm9yOiBhbnkpID0+IHJlc29sdmUoe3NjcmlwdDogbmFtZSwgbG9hZGVkOiBmYWxzZSwgc3RhdHVzOiAnTG9hZGVkJ30pO1xyXG4gICAgICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZSgnc2NyaXB0bG9hZGVyJylbMF0uaW5uZXJIVE1MID0gXCJcIjtcclxuICAgICAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ3NjcmlwdGxvYWRlcicpWzBdLmFwcGVuZENoaWxkKHNjcmlwdCk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG59Il19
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
var platform_browser_1 = require("@angular/platform-browser");
var http_1 = require("@angular/http");
require("rxjs/add/operator/map");
var MCQService = (function () {
    function MCQService(_http, sanitizer) {
        this._http = _http;
        this.sanitizer = sanitizer;
    }
    MCQService.prototype.getXmlData = function (url) {
        return this._http.get(url).map(function (res) { return res.text(); });
    };
    MCQService.prototype.convertXmlToJson = function (xml_string) {
        try {
            var result_array = [];
            var xmlparser = new DOMParser();
            var xmlDoc = xmlparser.parseFromString(xml_string, "text/xml");
            var questions = xmlDoc.getElementsByTagName("question");
            for (var i = 0; i < questions.length; i++) {
                var obj = {};
                var question = questions[i];
                obj['title'] = this.sanitizer.bypassSecurityTrustHtml(question.querySelector('title').innerHTML);
                obj['options'] = [];
                var options = question.getElementsByTagName("option");
                for (var j = 0; j < options.length; j++) {
                    obj['options'].push(options[j].childNodes[0].nodeValue);
                }
                obj['hasMultiAnswers'] =
                    question.getElementsByTagName("multipleanswers")[0].childNodes[0].nodeValue == "yes" ?
                        true : false;
                obj['answers'] = [];
                var answers = question.getElementsByTagName("answer");
                for (var j = 0; j < answers.length; j++) {
                    obj['answers'].push(parseInt(answers[j].childNodes[0].nodeValue) - 1);
                }
                obj['explanation'] = this.sanitizer.bypassSecurityTrustHtml(question.querySelector('explanation').innerHTML);
                obj['isAnswered'] = false;
                obj['userAnswer'] = [];
                result_array.push(obj);
            }
            return result_array;
        }
        catch (e) {
            alert(e);
            return [];
        }
    };
    MCQService.prototype.getXmlSettings = function (xml_string) {
        try {
            var result_array = {};
            var xmlparser = new DOMParser();
            var xmlDoc = xmlparser.parseFromString(xml_string, "text/xml");
            var settings = xmlDoc.getElementsByTagName("settings")[0].children;
            for (var i = 0; i < settings.length; i++) {
                var obj = {};
                var setting = settings[i];
                result_array[setting.nodeName] = setting.innerHTML;
            }
            return result_array;
        }
        catch (e) {
            alert(e);
            return [];
        }
    };
    return MCQService;
}());
MCQService = __decorate([
    core_1.Injectable(),
    __metadata("design:paramtypes", [http_1.Http, platform_browser_1.DomSanitizer])
], MCQService);
exports.MCQService = MCQService;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNxLnNlcnZpY2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJtY3Euc2VydmljZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFBLHNDQUF5QztBQUN6Qyw4REFBeUQ7QUFDekQsc0NBQTZDO0FBRzdDLGlDQUErQjtBQUUvQixJQUFhLFVBQVU7SUFDdEIsb0JBQW9CLEtBQVcsRUFBVSxTQUF1QjtRQUE1QyxVQUFLLEdBQUwsS0FBSyxDQUFNO1FBQVUsY0FBUyxHQUFULFNBQVMsQ0FBYztJQUFHLENBQUM7SUFDcEUsK0JBQVUsR0FBVixVQUFXLEdBQUc7UUFDYixNQUFNLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLFVBQUEsR0FBRyxJQUFJLE9BQUEsR0FBRyxDQUFDLElBQUksRUFBRSxFQUFWLENBQVUsQ0FBQyxDQUFDO0lBQ25ELENBQUM7SUFDQSxxQ0FBZ0IsR0FBaEIsVUFBaUIsVUFBVTtRQUN6QixJQUFHLENBQUM7WUFDRixJQUFJLFlBQVksR0FBRyxFQUFFLENBQUM7WUFFdEIsSUFBSSxTQUFTLEdBQUcsSUFBSSxTQUFTLEVBQUUsQ0FBQztZQUNoQyxJQUFJLE1BQU0sR0FBRyxTQUFTLENBQUMsZUFBZSxDQUFDLFVBQVUsRUFBQyxVQUFVLENBQUMsQ0FBQztZQUM5RCxJQUFJLFNBQVMsR0FBRyxNQUFNLENBQUMsb0JBQW9CLENBQUMsVUFBVSxDQUFDLENBQUM7WUFFeEQsR0FBRyxDQUFBLENBQUMsSUFBSSxDQUFDLEdBQUMsQ0FBQyxFQUFDLENBQUMsR0FBQyxTQUFTLENBQUMsTUFBTSxFQUFDLENBQUMsRUFBRSxFQUFDLENBQUM7Z0JBQ2xDLElBQUksR0FBRyxHQUFHLEVBQUUsQ0FBQztnQkFDYixJQUFJLFFBQVEsR0FBRyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUM7Z0JBRzVCLEdBQUcsQ0FBQyxPQUFPLENBQUMsR0FBRyxJQUFJLENBQUMsU0FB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QU0sQ0FBQyxZQUFZLENBQUM7UUFDdEIsQ0FBQztRQUFBLEtBQUssQ0FBQSxDQUFDLENBQUMsQ0FBQyxDQUFBLENBQUM7WUFDUixLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDVCxNQUFNLENBQUMsRUFBRSxDQUFDO1FBQ1osQ0FBQztJQUVILENBQUM7SUFDSCxpQkFBQztBQUFELENBQUMsQUE3RUQsSUE2RUM7QUE3RVksVUFBVTtJQUR0QixpQkFBVSxFQUFFO3FDQUVlLFdBQUksRUFBcUIsK0JBQVk7R0FEcEQsVUFBVSxDQTZFdEI7QUE3RVksZ0NBQVUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge0luamVjdGFibGV9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgRG9tU2FuaXRpemVyIH0gZnJvbSAnQGFuZ3VsYXIvcGxhdGZvcm0tYnJvd3Nlcic7XG5pbXBvcnQge0h0dHAsIFJlc3BvbnNlfSBmcm9tICdAYW5ndWxhci9odHRwJztcbmltcG9ydCB7SGVhZGVycywgUmVxdWVzdE9wdGlvbnN9IGZyb20gJ0Bhbmd1bGFyL2h0dHAnO1xuaW1wb3J0IHtPYnNlcnZhYmxlfSBmcm9tICdyeGpzL09ic2VydmFibGUnO1xuaW1wb3J0ICdyeGpzL2FkZC9vcGVyYXRvci9tYXAnO1xuQEluamVjdGFibGUoKVxuZXhwb3J0IGNsYXNzIE1DUVNlcnZpY2Uge1xuXHRjb25zdHJ1Y3Rvcihwcml2YXRlIF9odHRwOiBIdHRwLCBwcml2YXRlIHNhbml0aXplcjogRG9tU2FuaXRpemVyKXtcdH1cblx0Z2V0WG1sRGF0YSh1cmwpe1xuXHRcdHJldHVybiB0aGlzLl9odHRwLmdldCh1cmwpLm1hcChyZXMgPT4gcmVzLnRleHQoKSk7XG5cdH1cbiAgY29udmVydFhtbFRvSnNvbih4bWxfc3RyaW5nKXtcbiAgICB0cnl7XG4gICAgICBsZXQgcmVzdWx0X2FycmF5ID0gW107XG5cbiAgICAgIGxldCB4bWxwYXJzZXIgPSBuZXcgRE9NUGFyc2VyKCk7XG4gICAgICBsZXQgeG1sRG9jID0geG1scGFyc2VyLnBhcnNlRnJvbVN0cmluZyh4bWxfc3RyaW5nLFwidGV4dC94bWxcIik7XG4gICAgICBsZXQgcXVlc3Rpb25zID0geG1sRG9jLmdldEVsZW1lbnRzQnlUYWdOYW1lKFwicXVlc3Rpb25cIik7XG5cbiAgICAgIGZvcihsZXQgaT0wO2k8cXVlc3Rpb25zLmxlbmd0aDtpKyspe1xuICAgICAgICBsZXQgb2JqID0ge307XG4gICAgICAgIGxldCBxdWVzdGlvbiA9IHF1ZXN0aW9uc1tpXTtcblxuICAgICAgICAvL3RpdGxlXG4gICAgICAgIG9ialsndGl0bGUnXSA9IHRoaXMuc2FuaXRpemVyLmJ5cGFzc1NlY3VyaXR5VHJ1c3RIdG1sKHF1ZXN0aW9uLnF1ZXJ5U2VsZWN0b3IoJ3RpdGxlJykuaW5uZXJIVE1MKTsvL3F1ZXN0aW9uLmdldEVsZW1lbnRzQnlUYWdOYW1lKFwidGl0bGVcIilbMF0uY2hpbGROb2Rlc1swXS5ub2RlVmFsdWU7XG4gICAgICAgIC8vb3B0aW9uc1xuICAgICAgICBvYmpbJ29wdGlvbnMnXSA9IFtdO1xuICAgICAgICBsZXQgb3B0aW9ucyA9ICBxdWVzdGlvbi5nZXRFbGVtZW50c0J5VGFnTmFtZShcIm9wdGlvblwiKTtcbiAgICAgICAgZm9yKGxldCBqPTA7ajxvcHRpb25zLmxlbmd0aDtqKyspe1xuICAgICAgICAgIG9ialsnb3B0aW9ucyddLnB1c2gob3B0aW9uc1tqXS5jaGlsZE5vZGVzWzBdLm5vZGVWYWx1ZSk7XG4gICAgICAgIH1cblxuICAgICAgICAvL211bHRpIGFuc3dlcnNcbiAgICAgICAgb2JqWydoYXNNdWx0aUFuc3dlcnMnXSA9XG4gICAgICAgICAgcXVlc3Rpb24uZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJtdWx0aXBsZWFuc3dlcnNcIilbMF0uY2hpbGROb2Rlc1swXS5ub2RlVmFsdWU9PVwieWVzXCI/XG4gICAgICAgICAgdHJ1ZTpmYWxzZTtcblxuICAgICAgICAvL2Fuc3dlcnNcbiAgICAgICAgb2JqWydhbnN3ZXJzJ10gPSBbXTtcbiAgICAgICAgbGV0IGFuc3dlcnMgPSAgcXVlc3Rpb24uZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJhbnN3ZXJcIik7XG4gICAgICAgIGZvcihsZXQgaj0wO2o8YW5zd2Vycy5sZW5ndGg7aisrKXtcbiAgICAgICAgICBvYmpbJ2Fuc3dlcnMnXS5wdXNoKHBhcnNlSW50KGFuc3dlcnNbal0uY2hpbGROb2Rlc1swXS5ub2RlVmFsdWUpLTEpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy9leHBsYW5hdGlvblxuICAgICAgICBvYmpbJ2V4cGxhbmF0aW9uJ10gPSB0aGlzLnNhbml0aXplci5ieXBhc3NTZWN1cml0eVRydXN0SHRtbChxdWVzdGlvbi5xdWVyeVNlbGVjdG9yKCdleHBsYW5hdGlvbicpLmlubmVySFRNTCk7Ly9xdWVzdGlvbi5nZXRFbGVtZW50c0J5VGFnTmFtZShcImV4cGxhbmF0aW9uXCIpWzBdLmNoaWxkTm9kZXNbMF0ubm9kZVZhbHVlO1xuXG4gICAgICAgIC8vZGVmYXVsdCBwcm9wZXJ0aWVzXG4gICAgICAgIG9ialsnaXNBbnN3ZXJlZCddID0gZmFsc2U7XG4gICAgICAgIG9ialsndXNlckFuc3dlciddID0gW107XG5cbiAgICAgICAgcmVzdWx0X2FycmF5LnB1c2gob2JqKTtcbiAgICAgIH1cbiAgICAgIC8vY29uc29sZS5sb2cocmVzdWx0X2FycmF5KTtcbiAgICAgIHJldHVybiByZXN1bHRfYXJyYXk7XG5cbiAgICB9Y2F0Y2goZSl7XG4gICAgICBhbGVydChlKTtcbiAgICAgIHJldHVybiBbXTtcbiAgICB9XG5cbiAgfVxuXG4gIGdldFhtbFNldHRpbmdzKHhtbF9zdHJpbmcpe1xuICAgIHRyeXtcbiAgICAgIGxldCByZXN1bHRfYXJyYXkgPSB7fTtcblxuICAgICAgbGV0IHhtbHBhcnNlciA9IG5ldyBET01QYXJzZXIoKTtcbiAgICAgIGxldCB4bWxEb2MgPSB4bWxwYXJzZXIucGFyc2VGcm9tU3RyaW5nKHhtbF9zdHJpbmcsXCJ0ZXh0L3htbFwiKTtcbiAgICAgIGxldCBzZXR0aW5ncyA9IHhtbERvYy5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNldHRpbmdzXCIpWzBdLmNoaWxkcmVuO1xuXG4gICAgICBmb3IobGV0IGk9MDtpPHNldHRpbmdzLmxlbmd0aDtpKyspe1xuICAgICAgICBsZXQgb2JqID0ge307XG4gICAgICAgIGxldCBzZXR0aW5nID0gc2V0dGluZ3NbaV07XG4gICAgICAgIHJlc3VsdF9hcnJheVtzZXR0aW5nLm5vZGVOYW1lXSA9IHNldHRpbmcuaW5uZXJIVE1MO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJlc3VsdF9hcnJheTtcbiAgICB9Y2F0Y2goZSl7XG4gICAgICBhbGVydChlKTtcbiAgICAgIHJldHVybiBbXTtcbiAgICB9XG5cbiAgfVxufVxuIl19
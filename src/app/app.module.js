"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var platform_browser_1 = require("@angular/platform-browser");
var core_1 = require("@angular/core");
var forms_1 = require("@angular/forms");
var http_1 = require("@angular/http");
var material_1 = require("@angular/material");
var animations_1 = require("@angular/platform-browser/animations");
var app_1 = require("./app");
require("hammerjs");
var core_2 = require("@covalent/core");
var highlight_1 = require("@covalent/highlight");
var markdown_1 = require("@covalent/markdown");
var http_2 = require("@covalent/http");
var core_3 = require("@covalent/core");
var header_component_1 = require("./components/header/header.component");
var info_1 = require("./pages/home/info");
var script_service_1 = require("./services/script.service");
var db_service_1 = require("./services/db.service");
var pouchdbservice_service_1 = require("./services/pouchdbservice.service");
var mcq_service_1 = require("./pages/quiz/mcq/services/mcq.service");
var bookmark_service_1 = require("./components/bookmarks/service/bookmark.service");
var contents_1 = require("./components/contents");
var html5_component_1 = require("./components/html5/html5.component");
var image_component_1 = require("./components/image/image.component");
var video_component_1 = require("./components/video/video.component");
var core_4 = require("videogular2/core");
var controls_1 = require("videogular2/controls");
var overlay_play_1 = require("videogular2/overlay-play");
var buffering_1 = require("videogular2/buffering");
var pages_1 = require("./pages/pages");
var home_component_1 = require("./pages/home/home.component");
var view_component_1 = require("./pages/view/view.component");
var mcq_component_1 = require("./pages/quiz/mcq/mcq.component");
var info_component_1 = require("./pages/home/info/info.component");
var lessoninfo_component_1 = require("./pages/home/lessoninfo/lessoninfo.component");
var sidebar_component_1 = require("./pages/home/sidebar/sidebar.component");
var textbook_component_1 = require("./pages/textbook/textbook.component");
var slide_view_component_1 = require("./components/slide-view/slide-view.component");
var quiz_component_1 = require("./pages/quiz/quiz.component");
var header_component_2 = require("./pages/quiz/header/header.component");
var view_component_2 = require("./pages/quiz/view/view.component");
var result_component_1 = require("./pages/quiz/result/result.component");
var bookmarks_component_1 = require("./components/bookmarks/bookmarks.component");
var add_dialog_component_1 = require("./components/bookmarks/service/add-dialog/add-dialog.component");
var profile_component_1 = require("./pages/profile/profile.component");
var AppModule = (function () {
    function AppModule() {
    }
    return AppModule;
}());
AppModule = __decorate([
    core_1.NgModule({
        imports: [
            material_1.MaterialModule,
            animations_1.BrowserAnimationsModule,
            animations_1.NoopAnimationsModule,
            core_2.CovalentCoreModule.forRoot(),
            http_2.CovalentHttpModule.forRoot(),
            highlight_1.CovalentHighlightModule.forRoot(),
            markdown_1.CovalentMarkdownModule.forRoot(),
            core_3.CovalentExpansionPanelModule,
            platform_browser_1.BrowserModule,
            forms_1.FormsModule,
            http_1.HttpModule,
            core_4.VgCoreModule,
            controls_1.VgControlsModule,
            overlay_play_1.VgOverlayPlayModule,
            buffering_1.VgBufferingModule,
        ],
        providers: [
            script_service_1.Script,
            db_service_1.DB,
            pouchdbservice_service_1.PouchDBService,
            mcq_service_1.MCQService,
            bookmark_service_1.BookmarkService
        ],
        declarations: [
            app_1.AppComponent,
            pages_1.PageDirective,
            info_1.InfoContentDirective,
            home_component_1.HomeComponent,
            view_component_1.ViewComponent,
            mcq_component_1.MCQComponent,
            contents_1.ContentDirective,
            html5_component_1.html5Component,
            image_component_1.ImageComponent,
            video_component_1.VideoComponent,
            header_component_1.HeaderComponent,
            info_component_1.InfoComponent,
            lessoninfo_component_1.LessoninfoComponent,
            sidebar_component_1.SidebarComponent,
            textbook_component_1.TextbookComponent,
            slide_view_component_1.SlideViewComponent,
            quiz_component_1.QuizComponent,
            header_component_2.QuizHeaderComponent,
            view_component_2.QuizViewComponent,
            result_component_1.QuizResultComponent,
            bookmarks_component_1.BookmarksComponent,
            add_dialog_component_1.AddDialogComponent,
            profile_component_1.ProfileComponent,
        ],
        entryComponents: [
            home_component_1.HomeComponent,
            view_component_1.ViewComponent,
            quiz_component_1.QuizComponent,
            info_component_1.InfoComponent,
            lessoninfo_component_1.LessoninfoComponent,
            profile_component_1.ProfileComponent,
            html5_component_1.html5Component,
            image_component_1.ImageComponent,
            video_component_1.VideoComponent,
            textbook_component_1.TextbookComponent,
            add_dialog_component_1.AddDialogComponent
        ],
        bootstrap: [
            app_1.AppComponent,
        ]
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXBwLm1vZHVsZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImFwcC5tb2R1bGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBQSw4REFBaUU7QUFDakUsc0NBQXFEO0FBQ3JELHdDQUFzRDtBQUN0RCxzQ0FBcUQ7QUFDckQsOENBQXlEO0FBQ3pELG1FQUFvRztBQUVwRyw2QkFBNkM7QUFFN0Msb0JBQWtCO0FBR2xCLHVDQUFvRDtBQUNwRCxpREFBOEQ7QUFDOUQsK0NBQTREO0FBRTVELHVDQUFzRTtBQUN0RSx1Q0FBOEQ7QUFHOUQseUVBQTRFO0FBRzVFLDBDQUF5RDtBQUd6RCw0REFBaUU7QUFDakUsb0RBQTZEO0FBQzdELDRFQUF5RTtBQUN6RSxxRUFBNkU7QUFDN0Usb0ZBQXVGO0FBR3ZGLGtEQUE2RDtBQUM3RCxzRUFBMEU7QUFDMUUsc0VBQTBFO0FBQzFFLHNFQUEwRTtBQUcxRSx5Q0FBd0Q7QUFDeEQsaURBQTREO0FBQzVELHlEQUFnRTtBQUNoRSxtREFBNkQ7QUFLN0QsdUNBQXFEO0FBQ3JELDhEQUFtRTtBQUNuRSw4REFBbUU7QUFDbkUsZ0VBQXNFO0FBRXRFLG1FQUF3RTtBQUN4RSxxRkFBb0Y7QUFDcEYsNEVBQThFO0FBQzlFLDBFQUEyRTtBQUMzRSxxRkFBb0Y7QUFDcEYsOERBQW1FO0FBQ25FLHlFQUE0RTtBQUM1RSxtRUFBd0U7QUFDeEUseUVBQTJFO0FBQzNFLGtGQUFnRjtBQUNoRix1R0FBb0c7QUFDcEcsdUVBQXFFO0FBK0VyRSxJQUFhLFNBQVM7SUFBdEI7SUFBeUIsQ0FBQztJQUFELGdCQUFDO0FBQUQsQ0FBQyxBQUExQixJQUEwQjtBQUFiLFNBQVM7SUE1RXJCLGVBQVEsQ0FDUDtRQUNFLE9BQU8sRUFBRTtZQUNQLHlCQUFjO1lBQ2Qsb0NBQXVCO1lBQ3ZCLGlDQUFvQjtZQUVwQix5QkFBa0IsQ0FBQyxPQUFPLEVBQUU7WUFDNUIseUJBQWtCLENBQUMsT0FBTyxFQUFFO1lBQzVCLG1DQUF1QixDQUFDLE9BQU8sRUFBRTtZQUNqQyxpQ0FBc0IsQ0FBQyxPQUFPLEVBQUU7WUFDaEMsbUNBQTRCO1lBRTVCLGdDQUFhO1lBQ2IsbUJBQVc7WUFDWCxpQkFBVTtZQUNWLG1CQUFZO1lBQ1osMkJBQWdCO1lBQ2hCLGtDQUFtQjtZQUNuQiw2QkFBaUI7U0FFbEI7UUFDRCxTQUFTLEVBQUU7WUFDVCx1QkFBTTtZQUNOLGVBQUU7WUFDRix1Q0FBYztZQUNkLHdCQUFVO1lBQ1Ysa0NBQWU7U0FDaEI7UUFDRCxZQUFZLEVBQUU7WUFDWixrQkFBWTtZQUVaLHFCQUFhO1lBQ2IsMkJBQW9CO1lBQ3BCLDhCQUFhO1lBQ2IsOEJBQWE7WUFDYiw0QkFBWTtZQUVaLDJCQUFnQjtZQUNoQixnQ0FBYztZQUNkLGdDQUFjO1lBQ2QsZ0NBQWM7WUFFZCxrQ0FBZTtZQUNmLDhCQUFhO1lBQ2IsMENBQW1CO1lBQ25CLG9DQUFnQjtZQUNoQixzQ0FBaUI7WUFDakIseUNBQWtCO1lBQ2xCLDhCQUFhO1lBQ2Isc0NBQW1CO1lBQ25CLGtDQUFpQjtZQUNqQixzQ0FBbUI7WUFDbkIsd0NBQWtCO1lBQ2xCLHlDQUFrQjtZQUNsQixvQ0FBZ0I7U0FDakI7UUFDRCxlQUFlLEVBQUU7WUFDZiw4QkFBYTtZQUNiLDhCQUFhO1lBQ2IsOEJBQWE7WUFDYiw4QkFBYTtZQUNiLDBDQUFtQjtZQUNuQixvQ0FBZ0I7WUFFaEIsZ0NBQWM7WUFDZCxnQ0FBYztZQUNkLGdDQUFjO1lBQ2Qsc0NBQWlCO1lBQ2pCLHlDQUFrQjtTQUNuQjtRQUNELFNBQVMsRUFBRTtZQUNULGtCQUFZO1NBQ2I7S0FDRixDQUNGO0dBQ1ksU0FBUyxDQUFJO0FBQWIsOEJBQVMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBCcm93c2VyTW9kdWxlIH0gICAgICAgIGZyb20gJ0Bhbmd1bGFyL3BsYXRmb3JtLWJyb3dzZXInO1xuaW1wb3J0IHsgTmdNb2R1bGUgfSAgICAgICAgICAgICBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEZvcm1zTW9kdWxlIH0gICAgICAgICAgZnJvbSAnQGFuZ3VsYXIvZm9ybXMnO1xuaW1wb3J0IHsgSHR0cE1vZHVsZSB9ICAgICAgICAgICBmcm9tICdAYW5ndWxhci9odHRwJztcbmltcG9ydCB7IE1hdGVyaWFsTW9kdWxlIH0gICAgICAgZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwnO1xuaW1wb3J0IHsgQnJvd3NlckFuaW1hdGlvbnNNb2R1bGUsIE5vb3BBbmltYXRpb25zTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvcGxhdGZvcm0tYnJvd3Nlci9hbmltYXRpb25zJ1xuXG5pbXBvcnQgeyBBcHBDb21wb25lbnQgfSAgICAgICAgIGZyb20gJy4vYXBwJztcblxuaW1wb3J0ICdoYW1tZXJqcyc7XG5cbmltcG9ydCB7IENvdmFsZW50TGF5b3V0TW9kdWxlIH0gZnJvbSAnQGNvdmFsZW50L2NvcmUnO1xuaW1wb3J0IHsgQ292YWxlbnRDb3JlTW9kdWxlIH0gZnJvbSAnQGNvdmFsZW50L2NvcmUnO1xuaW1wb3J0IHsgQ292YWxlbnRIaWdobGlnaHRNb2R1bGUgfSBmcm9tICdAY292YWxlbnQvaGlnaGxpZ2h0JztcbmltcG9ydCB7IENvdmFsZW50TWFya2Rvd25Nb2R1bGUgfSBmcm9tICdAY292YWxlbnQvbWFya2Rvd24nO1xuaW1wb3J0IHsgQ292YWxlbnREeW5hbWljRm9ybXNNb2R1bGUgfSBmcm9tICdAY292YWxlbnQvZHluYW1pYy1mb3Jtcyc7XG5pbXBvcnQgeyBDb3ZhbGVudEh0dHBNb2R1bGUsIElIdHRwSW50ZXJjZXB0b3IgfSBmcm9tICdAY292YWxlbnQvaHR0cCc7XG5pbXBvcnQgeyBDb3ZhbGVudEV4cGFuc2lvblBhbmVsTW9kdWxlIH0gZnJvbSAnQGNvdmFsZW50L2NvcmUnO1xuXG4vL0NvbXBvbmVudHNcbmltcG9ydCB7IEhlYWRlckNvbXBvbmVudCB9ICAgICAgZnJvbSAnLi9jb21wb25lbnRzL2hlYWRlci9oZWFkZXIuY29tcG9uZW50JztcblxuLy9Ib21lcGFnZSBpbmZvIGNvbXBvbmVudFxuaW1wb3J0IHsgSW5mb0NvbnRlbnREaXJlY3RpdmUgfSBmcm9tICcuL3BhZ2VzL2hvbWUvaW5mbyc7XG5cbi8vc2VydmljZVxuaW1wb3J0IHsgU2NyaXB0IH0gICAgICAgICAgICAgICBmcm9tICcuL3NlcnZpY2VzL3NjcmlwdC5zZXJ2aWNlJztcbmltcG9ydCB7IERCIH0gICAgICAgICAgICAgICAgICAgZnJvbSAnLi9zZXJ2aWNlcy9kYi5zZXJ2aWNlJztcbmltcG9ydCB7IFBvdWNoREJTZXJ2aWNlIH0gICAgICAgZnJvbSAnLi9zZXJ2aWNlcy9wb3VjaGRic2VydmljZS5zZXJ2aWNlJztcbmltcG9ydCB7IE1DUVNlcnZpY2UgfSAgICAgICAgICAgZnJvbSAnLi9wYWdlcy9xdWl6L21jcS9zZXJ2aWNlcy9tY3Euc2VydmljZSc7XG5pbXBvcnQgeyBCb29rbWFya1NlcnZpY2UgfSAgICAgIGZyb20gJy4vY29tcG9uZW50cy9ib29rbWFya3Mvc2VydmljZS9ib29rbWFyay5zZXJ2aWNlJztcblxuLy9PYmplY3RpdmUgY29tcG9uZW50c1xuaW1wb3J0IHsgQ29udGVudERpcmVjdGl2ZSB9ICAgICBmcm9tICcuL2NvbXBvbmVudHMvY29udGVudHMnO1xuaW1wb3J0IHsgaHRtbDVDb21wb25lbnQgfSAgICAgICBmcm9tICcuL2NvbXBvbmVudHMvaHRtbDUvaHRtbDUuY29tcG9uZW50JztcbmltcG9ydCB7IEltYWdlQ29tcG9uZW50IH0gICAgICAgZnJvbSAnLi9jb21wb25lbnRzL2ltYWdlL2ltYWdlLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBWaWRlb0NvbXBvbmVudCB9ICAgICAgIGZyb20gJy4vY29tcG9uZW50cy92aWRlby92aWRlby5jb21wb25lbnQnO1xuXG4vL1ZpZGVvIGNvbXBvbmVudFxuaW1wb3J0IHsgVmdDb3JlTW9kdWxlIH0gICAgICAgICBmcm9tICd2aWRlb2d1bGFyMi9jb3JlJztcbmltcG9ydCB7IFZnQ29udHJvbHNNb2R1bGUgfSAgICAgZnJvbSAndmlkZW9ndWxhcjIvY29udHJvbHMnO1xuaW1wb3J0IHsgVmdPdmVybGF5UGxheU1vZHVsZSB9ICBmcm9tICd2aWRlb2d1bGFyMi9vdmVybGF5LXBsYXknO1xuaW1wb3J0IHsgVmdCdWZmZXJpbmdNb2R1bGUgfSAgICBmcm9tICd2aWRlb2d1bGFyMi9idWZmZXJpbmcnO1xuXG4vKmltcG9ydCB7IFJvdXRlck1vZHVsZSB9ICAgICAgICAgZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcbmltcG9ydCB7IHJvdXRlcyB9ICAgICAgICAgICAgICAgZnJvbSAnLi9hcHAucm91dGVzJzsqL1xuXG5pbXBvcnQgeyBQYWdlRGlyZWN0aXZlIH0gICAgICAgIGZyb20gJy4vcGFnZXMvcGFnZXMnO1xuaW1wb3J0IHsgSG9tZUNvbXBvbmVudCB9ICAgICAgICBmcm9tICcuL3BhZ2VzL2hvbWUvaG9tZS5jb21wb25lbnQnO1xuaW1wb3J0IHsgVmlld0NvbXBvbmVudCB9ICAgICAgICBmcm9tICcuL3BhZ2VzL3ZpZXcvdmlldy5jb21wb25lbnQnO1xuaW1wb3J0IHsgTUNRQ29tcG9uZW50IH0gICAgICAgICBmcm9tICcuL3BhZ2VzL3F1aXovbWNxL21jcS5jb21wb25lbnQnO1xuXG5pbXBvcnQgeyBJbmZvQ29tcG9uZW50IH0gICAgICAgIGZyb20gJy4vcGFnZXMvaG9tZS9pbmZvL2luZm8uY29tcG9uZW50JztcbmltcG9ydCB7IExlc3NvbmluZm9Db21wb25lbnQgfSAgZnJvbSAnLi9wYWdlcy9ob21lL2xlc3NvbmluZm8vbGVzc29uaW5mby5jb21wb25lbnQnO1xuaW1wb3J0IHsgU2lkZWJhckNvbXBvbmVudCB9ICAgICBmcm9tICcuL3BhZ2VzL2hvbWUvc2lkZWJhci9zaWRlYmFyLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBUZXh0Ym9va0NvbXBvbmVudCB9ICAgIGZyb20gJy4vcGFnZXMvdGV4dGJvb2svdGV4dGJvb2suY29tcG9uZW50JztcbmltcG9ydCB7IFNsaWRlVmlld0NvbXBvbmVudCB9ICAgZnJvbSAnLi9jb21wb25lbnRzL3NsaWRlLXZpZXcvc2xpZGUtdmlldy5jb21wb25lbnQnO1xuaW1wb3J0IHsgUXVpekNvbXBvbmVudCB9ICAgICAgICBmcm9tICcuL3BhZ2VzL3F1aXovcXVpei5jb21wb25lbnQnO1xuaW1wb3J0IHsgUXVpekhlYWRlckNvbXBvbmVudCB9ICBmcm9tICcuL3BhZ2VzL3F1aXovaGVhZGVyL2hlYWRlci5jb21wb25lbnQnO1xuaW1wb3J0IHsgUXVpelZpZXdDb21wb25lbnQgfSAgICBmcm9tICcuL3BhZ2VzL3F1aXovdmlldy92aWV3LmNvbXBvbmVudCc7XG5pbXBvcnQgeyBRdWl6UmVzdWx0Q29tcG9uZW50IH0gZnJvbSAnLi9wYWdlcy9xdWl6L3Jlc3VsdC9yZXN1bHQuY29tcG9uZW50JztcbmltcG9ydCB7IEJvb2ttYXJrc0NvbXBvbmVudCB9IGZyb20gJy4vY29tcG9uZW50cy9ib29rbWFya3MvYm9va21hcmtzLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBBZGREaWFsb2dDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvYm9va21hcmtzL3NlcnZpY2UvYWRkLWRpYWxvZy9hZGQtZGlhbG9nLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBQcm9maWxlQ29tcG9uZW50IH0gZnJvbSAnLi9wYWdlcy9wcm9maWxlL3Byb2ZpbGUuY29tcG9uZW50JztcblxuXG5ATmdNb2R1bGUoXG4gIHtcbiAgICBpbXBvcnRzOiBbXG4gICAgICBNYXRlcmlhbE1vZHVsZSxcbiAgICAgIEJyb3dzZXJBbmltYXRpb25zTW9kdWxlLFxuICAgICAgTm9vcEFuaW1hdGlvbnNNb2R1bGUsXG4gICAgICAvL1JvdXRlck1vZHVsZS5mb3JSb290KHJvdXRlcyksXG4gICAgICBDb3ZhbGVudENvcmVNb2R1bGUuZm9yUm9vdCgpLFxuICAgICAgQ292YWxlbnRIdHRwTW9kdWxlLmZvclJvb3QoKSxcbiAgICAgIENvdmFsZW50SGlnaGxpZ2h0TW9kdWxlLmZvclJvb3QoKSxcbiAgICAgIENvdmFsZW50TWFya2Rvd25Nb2R1bGUuZm9yUm9vdCgpLFxuICAgICAgQ292YWxlbnRFeHBhbnNpb25QYW5lbE1vZHVsZSxcblxuICAgICAgQnJvd3Nlck1vZHVsZSxcbiAgICAgIEZvcm1zTW9kdWxlLFxuICAgICAgSHR0cE1vZHVsZSxcbiAgICAgIFZnQ29yZU1vZHVsZSxcbiAgICAgIFZnQ29udHJvbHNNb2R1bGUsXG4gICAgICBWZ092ZXJsYXlQbGF5TW9kdWxlLFxuICAgICAgVmdCdWZmZXJpbmdNb2R1bGUsXG5cbiAgICBdLFxuICAgIHByb3ZpZGVyczogW1xuICAgICAgU2NyaXB0LCBcbiAgICAgIERCLCBcbiAgICAgIFBvdWNoREJTZXJ2aWNlLCBcbiAgICAgIE1DUVNlcnZpY2UsXG4gICAgICBCb29rbWFya1NlcnZpY2VcbiAgICBdLFxuICAgIGRlY2xhcmF0aW9uczogW1xuICAgICAgQXBwQ29tcG9uZW50LFxuXG4gICAgICBQYWdlRGlyZWN0aXZlLFxuICAgICAgSW5mb0NvbnRlbnREaXJlY3RpdmUsXG4gICAgICBIb21lQ29tcG9uZW50LFxuICAgICAgVmlld0NvbXBvbmVudCxcbiAgICAgIE1DUUNvbXBvbmVudCxcblxuICAgICAgQ29udGVudERpcmVjdGl2ZSxcbiAgICAgIGh0bWw1Q29tcG9uZW50LFxuICAgICAgSW1hZ2VDb21wb25lbnQsXG4gICAgICBWaWRlb0NvbXBvbmVudCxcblxuICAgICAgSGVhZGVyQ29tcG9uZW50LFxuICAgICAgSW5mb0NvbXBvbmVudCxcbiAgICAgIExlc3NvbmluZm9Db21wb25lbnQsXG4gICAgICBTaWRlYmFyQ29tcG9uZW50LFxuICAgICAgVGV4dGJvb2tDb21wb25lbnQsXG4gICAgICBTbGlkZVZpZXdDb21wb25lbnQsXG4gICAgICBRdWl6Q29tcG9uZW50LFxuICAgICAgUXVpekhlYWRlckNvbXBvbmVudCxcbiAgICAgIFF1aXpWaWV3Q29tcG9uZW50LFxuICAgICAgUXVpelJlc3VsdENvbXBvbmVudCxcbiAgICAgIEJvb2ttYXJrc0NvbXBvbmVudCxcbiAgICAgIEFkZERpYWxvZ0NvbXBvbmVudCxcbiAgICAgIFByb2ZpbGVDb21wb25lbnQsXG4gICAgXSxcbiAgICBlbnRyeUNvbXBvbmVudHM6IFsgXG4gICAgICBIb21lQ29tcG9uZW50LFxuICAgICAgVmlld0NvbXBvbmVudCxcbiAgICAgIFF1aXpDb21wb25lbnQsXG4gICAgICBJbmZvQ29tcG9uZW50LFxuICAgICAgTGVzc29uaW5mb0NvbXBvbmVudCxcbiAgICAgIFByb2ZpbGVDb21wb25lbnQsXG4gICAgICBcbiAgICAgIGh0bWw1Q29tcG9uZW50LCBcbiAgICAgIEltYWdlQ29tcG9uZW50LCBcbiAgICAgIFZpZGVvQ29tcG9uZW50LFxuICAgICAgVGV4dGJvb2tDb21wb25lbnQsXG4gICAgICBBZGREaWFsb2dDb21wb25lbnRcbiAgICBdLFxuICAgIGJvb3RzdHJhcDogW1xuICAgICAgQXBwQ29tcG9uZW50LFxuICAgIF1cbiAgfVxuKVxuZXhwb3J0IGNsYXNzIEFwcE1vZHVsZSB7IH1cbiJdfQ==
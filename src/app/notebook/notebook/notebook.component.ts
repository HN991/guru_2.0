import { Component, OnInit , AfterViewInit,
  ChangeDetectionStrategy, ChangeDetectorRef, Output, EventEmitter , ViewChild} from '@angular/core';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';
import { ChapterListService } from '../../services/coursedb.service';
import { UserdbService } from '../../services/userdb.service';
import { saveAs } from 'file-saver';
import { List } from 'immutable';
import { Chapter } from '../../models/chapter.model';
import { Unit } from '../../models/unit.model';
import { Lesson } from '../../models/lesson.model';

import tinymce from 'tinymce/tinymce';
/* import 'tinymce/themes/silver';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/advlist';
import 'tinymce/plugins/link';
import 'tinymce/plugins/table';
import 'tinymce/plugins/paste'; */

import { MessageService} from '../../services/message.service';
import { PageService } from '../../services/page.service';
import { Common } from 'src/app/services/common';
import { AppDefaultsService } from 'src/app/services/app-defaults.service';
import { isNumber } from 'util';
import { isNumeric } from 'rxjs/internal-compatibility';

//declare var tinymce: any;
@Component(
    {selector: 'app-notebook',
    templateUrl: './notebook.component.html',
    styleUrls: ['./notebook.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush}
)

export class NotebookComponent {
    @ViewChild('notbookarea', {static: false})notbookarea: any;

    grade:any;
    subject:any;
  
    sel_chapter_id: number;
    sel_chapter: Chapter;

    sel_unit_id: number;
    sel_unit: Unit;

    sel_lesson_id: number;
    sel_lesson: Lesson;

    chapters: any;
    units: any;
    lessons: any;

    editorLoaded = false;
    isMobile = false;
    editorInit: any;
    editorDataModel: string;

    getdataTextbook: any = {
        'chapter': '',
        'chaptername': '',
        'units': '',
        'unitsname': '',
        'lesson': '',
        'lessonname': '',
        'data': ''
    };

    constructor(
        private userDB : UserdbService,
        private pageService: PageService,
        public ads: AppDefaultsService,
        private changeRef : ChangeDetectorRef,
        public messageService : MessageService
    ) {
        const w:any = window;
        w.tinyMCE.overrideDefaults({
            base_url: '/',  // Base for assets such as skins, themes and plugins
            suffix: '.min'          // This will make Tiny load minified versions of all its assets
        });

        this.isMobile = Common.variables.isMobile;

        this.editorInit = {
            //plugins: 'lists advlist link paste table',
            toolbar: 'bold italic | fontselect fontsizeselect | styleselect | alignleft aligncenter alignright alignjustify | outdent indent | bullist numlist | undo redo',
            menubar: false,
            statusbar: false,
            skin_url: (window['www_root']+"/assets/tinyMCE/stb"),
            height: "100%",
            max_height: "100%",
            /* setup: (editor) => {
              editor.ui.registry.addButton('tox-toolbar', {
                text: 'Close',
                onAction: () => this.response("close")
              });
            } */
        };

        ChapterListService.AllChapters().then((chaps : Chapter[]) => {
            this.chapters = chaps;
            this.changeRef.markForCheck();
        });

        this.grade = isNumeric(AppDefaultsService.selected_grade) ? 'g'+AppDefaultsService.selected_grade : AppDefaultsService.selected_grade;
        this.subject = AppDefaultsService.selected_subject;

        this.pageService.updatePageTitle(this.messageService.get('notebook'));
    }

    onEditorChange(ev){}

    ngAfterViewInit() {}

    itemSelect(ev, item){
        switch (ev) {
            case 'reset':
                this.sel_chapter_id = undefined;
                this.sel_unit_id = undefined;
                this.sel_lesson_id = undefined;
                this.units = undefined;
                this.lessons = undefined;
                this.editorLoaded = false;
                break;
            case 'chapter':
                this.sel_chapter_id = item.id
                this.sel_chapter = item
                this.units = item.units;
                this.editorLoaded = false;
                break;
            case 'unit':
                this.sel_unit_id = item.id
                this.sel_unit = item
                this.lessons = item.lessons;
                this.editorLoaded = false;
                break;
            case 'lesson':
                this.sel_lesson_id = item.id
                this.sel_lesson = item
                this.lessonClick(this.sel_lesson_id);
                break;
            default:
                break;
        }

        this.changeRef.markForCheck();
    }

    goMainItem(){
        this.itemSelect('reset', false);
    }

    goPrevItem(){
        if (this.sel_unit_id) {
            this.sel_lesson_id = undefined;
            this.sel_unit_id = undefined;
            this.changeRef.markForCheck();
            return;
        }
        if (this.sel_chapter_id){
            this.sel_chapter_id = undefined;
            this.changeRef.markForCheck();
            return;
        }
    }

    lessonClick(sel_lesson_id) {
        if (this.sel_lesson_id && this.sel_chapter_id && this.sel_unit_id && this.editorLoaded) {
            this.savenotebook().then(()=>{
                this._lessonClick(sel_lesson_id);
            }).catch(()=>{
                this._lessonClick(sel_lesson_id);
            });
        } else {
            this._lessonClick(sel_lesson_id);
        }
    }

    private _lessonClick(sel_lesson_id) {
        this.sel_lesson_id = sel_lesson_id;
        const id: string = 'notebook_' + this.sel_chapter_id + '_' + this.sel_unit_id + '_' + this.sel_lesson_id;
        this.userDB.get(id).then((data : any) => {
            if (data) {
                this.getdataTextbook = data;
            } else {
                this.getdataTextbook = {
                    chapter: this.sel_chapter_id,
                    units: this.sel_unit_id,
                    lesson: this.sel_lesson_id,
                    data: ''
                }
            }
            this.getdataTextbook.id = id;
            this.addeditor();
        }).catch((er : any) => {
            console.log(er);
            this.getdataTextbook = {
                id: id,
                chapter: this.sel_chapter_id,
                units: this.sel_unit_id,
                lesson: this.sel_lesson_id,
                data: ''
            }
            this.addeditor();
        });
    }

    private addeditor() {
        this.editorLoaded = true;
        this.editorDataModel = this.getdataTextbook.data;
        this.changeRef.markForCheck();
    }
    private savenotebook() {
        this.getdataTextbook.data = this.editorDataModel;
        console.log('Saving Notbook', this.getdataTextbook);

        const textbook = this.getdataTextbook;
        let doc:any = {};
        doc.data = textbook.data;
        doc.chapter = textbook.sel_chapter_id;
        doc.units = textbook.sel_unit_id;
        doc.lesson = textbook.sel_lesson_id;
        doc.id = textbook.id;

        return this.userDB.put(this.getdataTextbook.id, doc);
    }

    ngOnDestroy() {
        this.savenotebook()
    }

    public download() {
        console.log('Downlaod notebook');
        const notes = [];
        this.userDB.get('notebook').then((doc:any) => {
            console.log('Notebooks', doc);
            doc.data.forEach(doc => {
                notes[doc._id] = doc.data;
            });
            this._download(notes);
        });
    }

    private _download(notes : any[]) {
        console.log('Downlaod notebook', notes);
        let content = '<style>  \
    ol {  \
      list-style-type: none;  \
      counter-reset: it' +
                'em;  \
      margin: 0;  \
      padding: 0; \
    } \
    ol > li { \
      d' +
                'isplay: table; \
      counter-increment: item;  \
      margin-bottom: 0.6em;' +
                ' \
    } \
    ol > li:before {  \
      content: counters(item, ".") ". ";  ' +
                '\
      display: table-cell;  \
      padding-right: 0.6em;    \
    } \
    l' +
                'i ol > li {  \
      margin: 0;  \
    } \
    li ol > li:before { \
      con' +
                'tent: counters(item, ".") " "; \
    } \
    h4 {  \
      margin-bottom: 0px;' +
                ' \
    } \
    h3 {  \
      padding-top: 10px; \
    } \
    p {  \
      pad' +
                'ding-bottom: 15px; \
    } \
    </style>';

        ChapterListService
            .AllChapters()
            .then((chapters : Chapter[]) => {
                content += '<ol>';
                chapters.forEach(chapter => {
                    content += '<li><h2>' + chapter.name + '</h2>';
                    content += '<ol>';
                    chapter
                        .units
                        .forEach((unit : Unit) => {
                            content += '<li><h3>' + unit.name + '</h3>';
                            content += '<ol>';
                            unit
                                .lessons
                                .forEach((lesson : Lesson) => {
                                    content += '<li><h4>' + lesson.name + '</h4>';
                                    const id = 'notebook_' + chapter.id + '_' + unit.id + '_' + lesson.id;
                                    if (notes[id]) {
                                        content += notes[id];
                                    }
                                    content += '</li>';
                                });
                            content += '</ol></li>';
                        });
                    content += '</ol></li>';
                });
                content += '</ol>';
                const file = new File(
                    [content],
                    'my notebook.htm',
                    {type: 'text/html;charset=utf-8'}
                );
                saveAs(file);
            });
    }




}

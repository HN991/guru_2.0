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

/* import 'tinymce';
import 'tinymce/themes/silver';
import 'tinymce/plugins/link';
import 'tinymce/plugins/paste';
import 'tinymce/plugins/table';
import 'tinymce/plugins/advlist'; */

import { MessageService} from '../../services/message.service';

//declare var tinymce: any;
@Component(
    {selector: 'app-notebook', 
    templateUrl: './notebook.component.html', 
    styleUrls: ['./notebook.component.scss'], 
    changeDetection: ChangeDetectionStrategy.OnPush}
)

export class NotebookComponent implements OnInit {
    @ViewChild('notbookarea', {static: false})notbookarea: any;

    sel_chapter_id: number;
    sel_unit_id: number;
    sel_lesson_id: number;

    data: any;
    chapterid: number;
    chapters: any;
    chaptername: string;

    unitid: number;
    units: any;
    unitsname: string;

    lessonid: number;
    lessons: any;
    lessonname: string;
    lessonsHeight: any;
    editorLoaded = false;

    slide: string;
    text = '';
    // editorloaded =false;
    getdataTextbook: any = {
        'chapter': '',
        'chaptername': '',
        'units': '',
        'unitsname': '',
        'lesson': '',
        'lessonname': '',
        'data': ''
    };
    editor;
    @Output()onEditorKeyup = new EventEmitter<any>();

    activeChapter: boolean;
    activeUnit: boolean;
    constructor(
        private userDB : UserdbService,
        private changeRef : ChangeDetectorRef,
        public messageService : MessageService
    ) {
        ChapterListService.AllChapters().then((chaps : Chapter[]) => {
            this.chapters = chaps;
            this.changeRef.markForCheck();
        });
    }

    itemSelect(ev, item){
        switch (ev) {
            case 'reset':
                this.sel_chapter_id = undefined;
                this.sel_unit_id = undefined;
                this.sel_lesson_id = undefined;
                this.units = undefined;
                this.lessons = undefined;
                break;
            case 'chapter':
                this.sel_chapter_id = item.id
                this.units = item.units;
                break;
            case 'unit':
                this.sel_unit_id = item.id
                this.lessons = item.lessons;
                break;
            case 'lesson':
                this.sel_lesson_id = item.id
                this.lessonClick(this.sel_lesson_id);
                break;
            default:
                break;
        }
     
      this.changeRef.markForCheck();
    }

    ngOnInit() {
        console.log(this.notbookarea.nativeElement.clientHeight);
        this.lessonsHeight = this.notbookarea.nativeElement.clientHeight;
    }

    ngAfterViewInit() {}

    chapterClick(chapterid, event) {
        if (this.lessonid > 0 && this.chapterid > 0 && this.unitid > 0) {
            this.savenotebook();
            //tinymce.activeEditor.setContent('');
        }
        this.lessonid = null;
        this.unitid = null;
        this.chapterid = chapterid;
        this.activeChapter = !this.activeChapter;
        this.lessons = [];
        ChapterListService
            .getChapterById(chapterid)
            .then(chap => {
                this.units = chap.units;
            });
    }
    unitClick(unitid) {
        if (this.lessonid > 0 && this.chapterid > 0 && this.unitid > 0) {
            this.savenotebook();
            //tinymce.activeEditor.setContent('');
        }
        this.lessonid = null;
        this.unitid = unitid;
        this.activeUnit = !this.activeUnit;
        ChapterListService
            .getUnitById(this.chapterid, unitid)
            .then(unit => {
                this.lessons = unit.lessons;
            });
    }

    lessonClick(lessonid) {
        if (this.lessonid > 0 && this.chapterid > 0 && this.unitid > 0) {
            this.savenotebook();
            //tinymce.activeEditor.setContent('');
        }
        this.lessonid = lessonid;
        const id: string = 'notebook_' + this.chapterid + '_' + this.unitid + '_' + this.lessonid;
        this
            .userDB.get(id).then((data : any) => {
                if (data) {
                    console.log(data);
                    this.getdataTextbook = data;
                } else {
                    this.getdataTextbook = {
                        chapter: this.chapterid,
                        units: this.unitid,
                        lesson: this.lessonid,
                        data: ''
                    }
                }
                this.getdataTextbook.id = id;
                this.addeditor();
                // this.schedule(5000);
            })
            .catch((er : any) => {
                console.log(er);
                this.getdataTextbook = {
                    id: id,
                    chapter: this.chapterid,
                    units: this.unitid,
                    lesson: this.lessonid,
                    data: ''
                }
                this.addeditor();
            });

    }

    private addeditor() {
        // if(this.editorLoaded){   return; }
        console.log(this.getdataTextbook.data);

        StudenttextbookDBService.studentTextBook$.emit(true);
        console.log(this.notbookarea.nativeElement.clientHeight);
        // this.lessonsHeight
        /* tinymce.init({
            selector: '#my-notetextbox', skin_url: 'assets/skins/lightgray', width: '100%', height: '100%', // (this.notbookarea.nativeElement.clientHeight -148),
            menubar: false,
            statusbar: false,
            plugins: [
                'advlist', 'link', 'paste', 'table'
            ],
            setup: editor => {
                this.editor = editor;
                this
                    .editor
                    .on('keyup', () => {
                        const content = editor.getContent();
                        this
                            .onEditorKeyup
                            .emit(content);
                    });
            }
        });
        tinymce.activeEditor.setContent(this.getdataTextbook.data); */
        this.editorLoaded = true;
        this.changeRef.markForCheck();

        setTimeout(() => {
            const mce_top_part: any = document.querySelector('.mce-toolbar-grp');
            const mce_edit_area: any = document.querySelector('.mce-edit-area');
            if (mce_edit_area) mce_edit_area.style.height = 'calc(100% - ' + (
                mce_top_part.clientHeight + 1
            ) + 'px)';
        }, 500);
    }
    private savenotebook() {
        if (this.editor) {
            this.getdataTextbook.data = this
                .editor
                .save();
        }
        console.log('Saving Notbook', this.getdataTextbook);

        const textbook = this.getdataTextbook;
        this
            .userDB
            .safePut(this.getdataTextbook.id, function (doc) {
                if (textbook.data == 'undefined') {
                    return false;
                }
                doc.data = textbook.data;
                if (!doc._id) {
                    doc.chapter = textbook.chapterid;
                    doc.units = textbook.unitid;
                    doc.lesson = textbook.lessonid;
                    doc._id = textbook.id;
                }
                doc.type = 'notebook';
                return doc;
            });

    }
    ngOnDestroy() {
        this.savenotebook()
        //tinymce.remove(this.editor);
        StudenttextbookDBService.studentTextBook$.emit(false);
    }

    public download() {
        console.log('Downlaod notebook');
        const notes = [];
        this
            .userDB
            .getDatabase()
            .find({
                selector: {
                    type: 'notebook'
                }
            })
            .then(docs => {
                console.log('Notebooks', docs);
                docs
                    .docs
                    .forEach(doc => {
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

}

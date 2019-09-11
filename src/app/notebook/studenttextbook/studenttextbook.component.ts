import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, EventEmitter, Input, Output } from '@angular/core';
import { MatDialogRef } from '@angular/material';
import { HttpClient } from '@angular/common/http';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';

import { UserdbService } from '../../services/userdb.service';

import 'tinymce';
/* import 'tinymce/themes/silver';
import 'tinymce/plugins/link';
import 'tinymce/plugins/paste';
import 'tinymce/plugins/table';
import 'tinymce/plugins/advlist'; */

import { MessageService} from '../../services/message.service';

import tinymce from 'tinymce/tinymce';
import 'tinymce/themes/silver';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/advlist';
import 'tinymce/plugins/link';
import 'tinymce/plugins/table';
import 'tinymce/plugins/paste';

//declare var tinymce: any;

@Component({
  selector: 'app-textbook',
  templateUrl: './studenttextbook.component.html',
  styleUrls: ['./studenttextbook.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class StudenttextbookComponent implements OnInit {

  @Input() elementId: String;
  @Output() onEditorKeyup = new EventEmitter<any>();
  chapter: Number;
  chaptername: string;
  units: Number;
  unitsname: string;
  lesson: Number;
  lessonname: string;
  slide: string;
  text = '';
  getdataTextbook: any = {
    'chapter': '',
    'chaptername': '',
    'units': '',
    'unitsname': '',
    'lesson': '',
    'lessonname': '',
    'data': ''
  };
  editorDataModel: string;
  parentElementHeight = 0;
  parentElementWidth = 0;
  editorInit: any;

  constructor(
    public dialogRef: MatDialogRef<StudenttextbookComponent>,
    private changeRef: ChangeDetectorRef,
    public http: HttpClient,
    private userDB: UserdbService,
    public messageService: MessageService
  ) {

    const w:any = window;
    w.tinyMCE.overrideDefaults({
      base_url: '/',  // Base for assets such as skins, themes and plugins
      suffix: '.min'          // This will make Tiny load minified versions of all its assets
    });

  }

  ngOnInit() {

    this.editorInit = {
      //plugins: 'lists advlist link paste table',
      toolbar: 'bold italic | fontselect fontsizeselect | styleselect | alignleft aligncenter alignright alignjustify | outdent indent | bullist numlist | undo redo',
      menubar: false,
      statusbar: false,
      height: "100%",
      max_height: "100%",
      /* setup: (editor) => {
        editor.ui.registry.addButton('tox-toolbar', {
          text: 'Close',
          onAction: () => this.response("close")
        });
      } */
    };

    let w:any = window;
    if (!w.cordova){
      this.editorInit.skin_url = (window['www_root']+"/assets/tinyMCE/stb");
    }

    const id: string = 'notebook_' + this.chapter + '_' + this.units + '_' + this.lesson;
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('view');
    this.parentElementHeight = bg.clientHeight;
    this.parentElementWidth = bg.clientWidth;
     this.userDB.get(id).then(data => {
      if (data) {
        this.getdataTextbook = data;
        this.changeRef.markForCheck();
      } else {
        this.getdataTextbook = {
          chapter: this.chapter,
          units: this.units,
          lesson: this.lesson,
          data: ''
        }
      }
      this.getdataTextbook.id = id;
      this.addeditor();
      // this.schedule(5000);
    }).catch((er: any) => {
      this.getdataTextbook = {
        id: id,
        chapter: this.chapter,
        units: this.units,
        lesson: this.lesson,
        data: ''
      }
      this.addeditor();
    });
  }

  private addeditor() {
    this.editorDataModel = this.getdataTextbook.data
    StudenttextbookDBService.studentTextBook$.emit(true);
    this.changeRef.markForCheck();
  }
  
  ngOnDestroy() {
    this.savenotebook()
    StudenttextbookDBService.studentTextBook$.emit(false);
  }

  private savenotebook() {
    this.getdataTextbook.data = this.editorDataModel;

    const textbook = this.getdataTextbook;
    this.userDB.safePut(this.getdataTextbook.id, function(doc) {
      if (textbook.data == 'undefined') {
        return false;
      }
      doc.data = textbook.data;
      if (!doc._id) {
        doc.chapter = textbook.chapterid;
        doc.units   = textbook.unitid;
        doc.lesson  = textbook.lessonid;
        doc._id     = textbook.id;
        doc.type    = 'notebook';
      }
      return doc;
    });

  }

  response(response) {
    this.dialogRef.close(response);
  }

  close(){
    this.response("close");
  }
}


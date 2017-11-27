import { Component, OnInit, OnDestroy, AfterViewInit, 
  ChangeDetectionStrategy, ChangeDetectorRef, EventEmitter, Input, Output } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { Headers, Http } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';

import { ChapterListService } from '../../services/coursedb.service';
import { UserdbService } from '../../services/userdb.service';

import 'tinymce';
import 'tinymce/themes/modern';
import 'tinymce/plugins/link';
import 'tinymce/plugins/paste';
import 'tinymce/plugins/table';
import 'tinymce/plugins/advlist';

import { MessageService} from '../../services/message.service';

declare var tinymce: any;

@Component({
  selector: 'app-textbook',
  templateUrl: './studenttextbook.component.html',
  styleUrls: ['./studenttextbook.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class StudenttextbookComponent implements OnInit {

  @Input() elementId: String;
  @Output() onEditorKeyup = new EventEmitter<any>();
  chapter:Number;
  chaptername:string;
  units:Number;
  unitsname:string;
  lesson:Number;
  lessonname:string;
  slide:string;
  text:string="";
  getdataTextbook:any={
    "chapter":"",
    "chaptername":"",
    "units":"",
    "unitsname":"",
    "lesson":"",
    "lessonname":"",
    "data":""
  };
  parentElementHeight=0;
  parentElementWidth=0;

  constructor(public dialogRef: MdDialogRef<StudenttextbookComponent>,
    private changeRef:ChangeDetectorRef,
    public http: Http,
    private userDB: UserdbService,
    private messageService: MessageService
  ) { 
  }
  editor;
 
  ngOnInit() {
  
    console.log ("chapter : "+this.chapter);
    console.log ("units : " +this.units);
    console.log ("lesson : "+this.lesson);
    let id:string ="notebook_"+this.chapter+"_"+this.units+"_"+this.lesson;
    console.log(id);
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('view');
    this.parentElementHeight = bg.clientHeight;
    this.parentElementWidth = bg.clientWidth;
     this.userDB.get(id).then(data=>{
      if(data){
        console.log(data);
        this.getdataTextbook = data;
        this.changeRef.markForCheck();
      }else{
        this.getdataTextbook = {
          chapter:this.chapter,
          units:this.units,
          lesson:this.lesson,
          data:""
        }
      }
      this.getdataTextbook.id = id;
      this.addeditor();
      //this.schedule(5000);
    }).catch((er:any)=>{
      console.log(er);
      this.getdataTextbook = {
        id: id,
        chapter:this.chapter,
        units:this.units,
        lesson:this.lesson,
        data:""
      }
      this.addeditor();
    });
  }

  ngAfterViewInit() {

  }

  private addeditor(){
    console.log(this.getdataTextbook.data);
    StudenttextbookDBService.studentTextBook$.emit(true);
    tinymce.init({
      selector: '#my-notetextbox',
      skin_url: 'assets/skins/lightgray',
      width:'95vw',
      menubar:false,
      statusbar:false,
      plugins: ['advlist', 'link', 'paste', 'table'],
      height:(this.parentElementHeight-174),
      setup: editor => {
        this.editor = editor;
        editor.on('keyup', () => {
          const content = editor.getContent();
          this.onEditorKeyup.emit(content);
        });
      
      },
    });
    tinymce.activeEditor.setContent(this.getdataTextbook.data);
    this.changeRef.markForCheck();    
  }
  ngOnDestroy() {
    this.savenotebook()
    tinymce.remove(this.editor);
    StudenttextbookDBService.studentTextBook$.emit(false);
  }

  private savenotebook(){
    this.getdataTextbook.data = this.editor.save();
    console.log("Saving Notbook", this.getdataTextbook);

    let textbook = this.getdataTextbook;
    this.userDB.safePut(this.getdataTextbook.id, function(doc){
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

  response(response){
    this.dialogRef.close(response);
  }
}


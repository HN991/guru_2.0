import { Component, OnInit , AfterViewInit,  Output,EventEmitter ,ViewChild} from '@angular/core';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';
import { ChapterListService, Chapter } from '../../services/coursedb.service';
import { UserdbService } from '../../services/userdb.service';

import 'tinymce';
import 'tinymce/themes/modern';

declare var tinymce: any;
@Component({
  selector: 'app-notebook',
  templateUrl: './notebook.component.html',
  styleUrls: ['./notebook.component.scss']
})

export class NotebookComponent implements OnInit {
 @ViewChild('notbookarea') notbookarea :any;

data:any;
chapterid:number;
chapters:any;
chaptername:string;

unitid:number;
units:any;
unitsname:string;


lessonid:number;
lessons:any;
lessonname:string;
lessonsHeight:any;
editorLoaded: boolean = false;

slide:string;
text:string="";
//editorloaded =false;
getdataTextbook:any={
"chapter":"",
"chaptername":"",
"units":"",
"unitsname":"",
"lesson":"",
"lessonname":"",
"data":""
};
  constructor(private userDB: UserdbService) {
    ChapterListService.AllChapters().then((chaps:Chapter[])=>{
      this.chapters = chaps;
      console.log(this.chapters);
    });
   }
   editor;
   @Output() onEditorKeyup = new EventEmitter<any>();

  ngOnInit() {
     console.log(this.notbookarea.nativeElement.clientHeight);
    this.lessonsHeight=this.notbookarea.nativeElement.clientHeight-69;
  }

   ngAfterViewInit() {


  }
  chapterClick(chapterid){
    if(this.lessonid>0 && this.chapterid>0 && this.unitid>0){
        this.savenotebook();
        tinymce.activeEditor.setContent("");
    }
    this.lessonid=null;
    this.unitid =null;
    this.chapterid=chapterid;
    this.lessons=[];
     setTimeout(()=> {this.units =ChapterListService.getChapterById(chapterid).units
      console.log(this.units);
    });
  }
  unitClick(unitid){
     if(this.lessonid>0 && this.chapterid>0 && this.unitid>0){
        this.savenotebook();
        tinymce.activeEditor.setContent("");
    }
    this.lessonid=null;
    this.unitid=unitid;
      setTimeout(()=> {this.lessons =ChapterListService.getUnitById(this.chapterid,unitid).lessons
      console.log(this.lessons);
    });
  }

  lessonClick(lessonid){
    if(this.lessonid>0 && this.chapterid>0 && this.unitid>0){
      this.savenotebook();
      tinymce.activeEditor.setContent("");
    }
    this.lessonid =lessonid;
    let id:string ="notebook_"+this.chapterid+"_"+this.unitid+"_"+this.lessonid;
    this.userDB.get(id).then(data=>{
      if(data){
        console.log(data);
        this.getdataTextbook=data;
      }else{
        this.getdataTextbook = {
          chapter:this.chapterid,
          units:this.unitid,
          lesson:this.lessonid,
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
          chapter:this.chapterid,
          units:this.unitid,
          lesson:this.lessonid,
          data:""
        }
        this.addeditor();
    });

  }


  private addeditor(){
    // if(this.editorLoaded){
    //   return;
    // }
    console.log(this.getdataTextbook.data);

    StudenttextbookDBService.studentTextBook$.emit(true);
    console.log(this.notbookarea.nativeElement.clientHeight);
   // this.lessonsHeight
    tinymce.init({
      selector: '#my-notetextbox',
      skin_url: 'assets/skins/lightgray',
      width:'100%',
      height: (this.notbookarea.nativeElement.clientHeight -148),
      menubar:false,
      statusbar:false,
      setup: editor => {
        this.editor = editor;
        this.editor.on('keyup', () => {
          const content = editor.getContent();
          this.onEditorKeyup.emit(content);
        });
      },
    });
    tinymce.activeEditor.setContent(this.getdataTextbook.data);
    this.editorLoaded=true;
  }
  private savenotebook(){
    if(this.editor){
      this.getdataTextbook.data = this.editor.save();
    }
    console.log("Saving Notbook", this.getdataTextbook);

    let textbook = this.getdataTextbook;
    this.userDB.safePut(this.getdataTextbook.id,function(doc){
      if(!textbook.data || textbook.data == 'undefined') return false;
      doc.data = textbook.data;
      if(!doc._id){
        doc.chapter=textbook.chapterid;
        doc.units=textbook.unitid;
        doc.lesson=textbook.lessonid;
        doc._id=textbook.id;
      }
      return doc;
    });

  }
  ngOnDestroy() {
      this.savenotebook()
      tinymce.remove(this.editor);
      StudenttextbookDBService.studentTextBook$.emit(false);
  }
}

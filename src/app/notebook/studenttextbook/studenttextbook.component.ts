import { Component, OnInit,
  OnDestroy,
  AfterViewInit,
  EventEmitter,
  Input,
  Output } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { Headers, Http }                from '@angular/http';
import {Observable} from 'rxjs/Rx';
import { StudenttextbookDBService }  from '../../services/studenttextbook.dbservice.service';
import 'tinymce';
import 'tinymce/themes/modern';
<<<<<<< HEAD
import { ChapterListService } from '../../services/coursedb.service';
import { UserdbService } from '../../services/userdb.service';
declare var tinymce: any;
=======
>>>>>>> d9216bcc48e4855efb83e7930e5caba852d3a8c3

@Component({
  selector: 'app-textbook',
  templateUrl: './studenttextbook.component.html',
  styleUrls: ['./studenttextbook.component.scss']
})


export class StudenttextbookComponent implements OnInit {

@Input() elementId: String;
@Output() onEditorKeyup = new EventEmitter<any>();
userDB:UserdbService;
chapter:string;
chaptername:string;
units:string;
unitsname:string;
lesson:string;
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
"data":""};
parentElementHeight=0;
parentElementWidth=0;
  constructor(public dialogRef: MdDialogRef<StudenttextbookComponent>
  ,public http: Http) { 
      UserdbService.getInstance().then((inst:UserdbService)=> this.userDB = inst );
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
        this.getdataTextbook=data;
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
      skin_url: '/assets/skins/lightgray',
      width:'95vw',
      menubar:false,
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
}
ngOnDestroy() {
    this.savenotebook()
    tinymce.remove(this.editor);
    StudenttextbookDBService.studentTextBook$.emit(false);
  }
// private schedule(seconds){
//   let timer = Observable.timer(seconds);
//   timer.subscribe(t => {
//    this.savenotebook();
//   });
// }
// private savenotebook(){


//   let c = ChapterListService.getChapterById(this.chapter);
//   let u = ChapterListService.getUnitById(this.chapter, this.units);
//   let l = ChapterListService.getLessonById(Number(this.chapter), Number(this.units), Number(this.lesson));
//   let notetextbox:any = this.editor.save();
//   console.log(notetextbox);
//   let id:string ="notebook_"+this.chapter+"_"+this.units+"_"+this.lesson;
//   this.getdataTextbook.chapter=this.chapter;
//   this.getdataTextbook.chaptername=c.name;
//   this.getdataTextbook.units=this.units;
//   this.getdataTextbook.unitsname=u.name;
//   this.getdataTextbook.lesson=this.lesson;
//   this.getdataTextbook.lessonname=l.name;
//   this.getdataTextbook.data=notetextbox;
//    this.userDB.put(id,this.getdataTextbook);

// }

  private savenotebook(){
    this.getdataTextbook.data = this.editor.save();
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

  response(response){
      this.dialogRef.close(response);
  }
}


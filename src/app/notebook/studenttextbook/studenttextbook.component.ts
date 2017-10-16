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

declare var tinymce: any;

@Component({
  selector: 'app-textbook',
  templateUrl: './studenttextbook.component.html',
  styleUrls: ['./studenttextbook.component.scss']
})


export class StudenttextbookComponent implements OnInit {

@Input() elementId: String;
@Output() onEditorKeyup = new EventEmitter<any>();

chapter:string;
units:string;
lesson:string;
slide:string;
text:string="";
getdataTextbook:any={
"chapter":"",
"units":"",
"lesson":"",
"data":""};
parentElementHeight=0;
parentElementWidth=0;
  constructor(public dialogRef: MdDialogRef<StudenttextbookComponent>
  ,public http: Http,private studenttextbookDBService: StudenttextbookDBService, ) { }
  editor;
 
  ngOnInit() {
    console.log ("chapter : "+this.chapter);
    console.log ("units : " +this.units);
    console.log ("lesson : "+this.lesson);
    let id:string =this.chapter+"_"+this.units+"_"+this.lesson;
    console.log(id);
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('view');
    this.parentElementHeight = bg.clientHeight;
    this.parentElementWidth = bg.clientWidth;
    this.studenttextbookDBService.get(id).then(data=>{
      if(data){
        console.log(data);
        this.getdataTextbook=data;
        let q:any =data 
        this.text=q.data;  
      }else{
        this.getdataTextbook.chapter=this.chapter;
        this.getdataTextbook.units=this.units;
        this.getdataTextbook.lesson=this.lesson;
        this.getdataTextbook.data="";
      }
      this.addeditor();
      //this.schedule(5000);
    }).catch((er:any)=>{
    
    });
  }
  ngAfterViewInit() {

  }
private addeditor(){
    console.log(this.getdataTextbook.data);
    document.getElementById("my-notetextbox").innerText=this.getdataTextbook.data;
    this.studenttextbookDBService.studentTextBook$.emit(true);
    tinymce.init({
      selector: '#my-notetextbox',
      skin_url: '/assets/skins/lightgray',
      width:'95vw',
      height:(this.parentElementHeight-174),
      setup: editor => {
        this.editor = editor;
        editor.on('keyup', () => {
          const content = editor.getContent();
          this.onEditorKeyup.emit(content);
        });
       
      },
    });
}
ngOnDestroy() {
    this.savenotebook()
    tinymce.remove(this.editor);
    this.studenttextbookDBService.studentTextBook$.emit(false);
  }
// private schedule(seconds){
//   let timer = Observable.timer(seconds);
//   timer.subscribe(t => {
//    this.savenotebook();
//   });
// }
private savenotebook(){

  let notetextbox:any = this.editor.save();
  console.log(notetextbox);
    let id:string =this.chapter+"_"+this.units+"_"+this.lesson;
    this.getdataTextbook.chapter=this.chapter;
    this.getdataTextbook.units=this.units;
    this.getdataTextbook.lesson=this.lesson;
    this.getdataTextbook.data=notetextbox;
    this.studenttextbookDBService.put(id,this.getdataTextbook);
     //this.schedule(5000);


    // .then(result=>{
    //    this.schedule(5000);
    // })
    // .catch(error=>{
    //     this.schedule(5000);
    // });
   

}
  response(response){
      this.dialogRef.close(response);
  }
}


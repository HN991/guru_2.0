import { Component, OnInit, AfterViewInit ,Input } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';

@Component({
  selector: 'app-end',
  templateUrl: './end.component.html',
  styleUrls: ['./end.component.scss']
})
export class EndComponent implements OnInit {

  @Input() chapter: any;
  @Input() unit: any;
  @Input() lesson: any;
  public dialogRef: MdDialogRef<EndComponent>

  constructor() { }

  ngOnInit() {
  }
  scale:number =1;
  parentElementHeight :number
  mainImage={"height": 580}
  smallImage={"height": 180,
                "width":180  
              }
  bigImage={"height": 250,
                "width":250  
              }
  ngAfterViewInit() {
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('end-comp');
    bg.parentElement.parentElement.style.backgroundColor = '#62b5f7';
    bg.parentElement.parentElement.style.backgroundImage = 'url(assets/endlessonback.png)';
    bg.parentElement.parentElement.style.backgroundRepeat = 'no-repeat';
    bg.parentElement.parentElement.style.backgroundSize = 'cover';
    this.parentElementHeight =bg.parentElement.parentElement.clientHeight;

    setTimeout(()=> {        
          this.slideScale();
      },100);
  }

private slideScale(){
     //let div:any = this.contentDiv;
     let bg: HTMLDivElement = <HTMLDivElement>document.getElementById('button-container');
     
     let divHeight=this.parentElementHeight;
     let imageHeight =bg.clientHeight;
     let scaleHeight =divHeight/imageHeight;

    //  let divWidth =div.nativeElement.clientWidth;
    //  let imageWidth = this.data.mainImage.width;
    //  let scaleWidth =divWidth/imageWidth;
      this.scale=scaleHeight
    //  if(scaleHeight >scaleWidth){
    //    this.scale=scaleWidth
    //  }else{
    //    this.scale=scaleHeight
    //  }
  }

  close(page, id){
    let link: any = false;
    switch (page){
      case 'exam':
        link = `exam/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'shortnote':
        link = `shortnote/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'activity':
        link = `activity/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'lesson':
        link = `lesson/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
      case 'textbook':
        link = `textbook/${this.chapter.id}/${this.unit.id}/${this.lesson.id}`;
        break;
    }
    this.dialogRef.close(link);
  }
}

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
  parentElementWidth :number
  mainImage={"height": 840,
              "width": 1390};
  smallImage={"height": 250,
                "width":250  
              }
  bigImage={"height": 350,
                "width":350  
              }

  ngAfterViewInit() {
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('end-comp');
     bg.parentElement.parentElement.style.position= 'relative';
     bg.parentElement.parentElement.style.overflow='hidden';
     bg.parentElement.parentElement.style.borderRadius= '6px';
     bg.parentElement.parentElement.style.padding='0px';
     bg.parentElement.parentElement.style.maxHeight='580px';
     bg.parentElement.parentElement.style.backgroundColor='#39a8f0';
    this.parentElementHeight =bg.parentElement.parentElement.clientHeight;
    this.parentElementWidth =bg.parentElement.parentElement.clientWidth;

    //setTimeout(()=> {        
          this.slideScale();
    //  });
  }

private slideScale(){
     let divHeight=this.parentElementHeight;
     let imageHeight =this.mainImage.height;
     let scaleHeight =divHeight/imageHeight;

      let divWidth =this.parentElementWidth;
      let imageWidth = this.mainImage.width;
      let scaleWidth =divWidth/imageWidth;
      this.scale=scaleHeight
      if(scaleHeight >scaleWidth){
       this.scale=scaleWidth
      }else{
        this.scale=scaleHeight
      }
     // this.scale=1;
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

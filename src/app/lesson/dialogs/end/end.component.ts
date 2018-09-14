import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, AfterViewInit ,Input } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'app-lesson-end',
  templateUrl: './end.component.html',
  styleUrls: ['./end.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EndComponent implements OnInit {

  @Input() chapter: number;
  @Input() unit: number;
  @Input() lesson: number;
  @Input() isDialog: boolean = true;
  @Input() endOfBook: boolean = false;
  @Input() heading: string = '';
  @Input() subheading: string = '';
  @Input() lessonLink:string;

  scale:number =1;
  parentElementHeight :number;
  parentElementWidth :number;

  mainImage = {
                "height": 1000,
                "width": 1500
              };
  smallImage= {
                "height": 250,
                "width":360
              };

  bigImage= {
              "height": 518,
              "width":600
            }

  p_top = 0;

  buttons = [
    [MessageService.get('quiz'), 'test.gif', 'exam'],
    [MessageService.get('short_note'), 'shortnotes.gif', 'shortnote'],
    [MessageService.get('activity'), 'activity.gif', 'activity'],
    [MessageService.get('lesson_unit'), 'lesson-section.gif', 'lesson'],
    //[MessageService.get('text_book'), 'textbook.gif', 'textbook'],
  ];
  newButtons = [];

  updateButtons(bigOne) {
    let i = 3;
    this.buttons.forEach((element, index) => {
      if (element[2] === bigOne) {
        i = index;
      }
    });
    if (i !== 3) {
      const t = this.buttons[3];
      this.buttons[3] = this.buttons[i];
      this.buttons[i] = t;
    }
    this.changeRef.markForCheck();
  }

  constructor(private router: Router, private changeRef:ChangeDetectorRef, public messageService: MessageService) { }

  

  ngOnInit() {
  }
  ngAfterViewInit() {
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('end-comp');
    bg.parentElement.parentElement.style.position= 'relative';
    bg.parentElement.parentElement.style.overflow='hidden';
    bg.parentElement.parentElement.style.borderRadius= '6px';
    bg.parentElement.parentElement.style.padding='0px';
    bg.parentElement.parentElement.style.maxHeight='580px';
    bg.parentElement.parentElement.style.backgroundColor='#39a8f0';
    this.parentElementHeight = bg.parentElement.parentElement.clientHeight;
    this.parentElementWidth = bg.parentElement.parentElement.clientWidth;

    setTimeout(()=> {
      this.slideScale(this.parentElementHeight, this.parentElementWidth);
      this.changeRef.markForCheck();
    });
  }

  slideScale(divHeight, divWidth){
    //  let imageHeight = this.mainImage.height;
    //  let scaleHeight = divHeight/imageHeight;

    //   let imageWidth = this.mainImage.width;
    //   let scaleWidth = divWidth/imageWidth;
    //   this.scale=scaleHeight
    //   if(scaleHeight >scaleWidth){
    //    this.scale=scaleWidth
    //   }else{
    //     this.scale=scaleHeight
    //   }
     // this.scale=1;
  }

  close(page, id){
    let link: any = false;
    switch (page){
      case 'exam':
        link = `quiz/${this.chapter}/${this.unit}/${this.lesson}`;
        break;
      case 'shortnote':
        link = `shortnote/${this.chapter}/${this.unit}`;
        break;
      case 'activity':
        link = `activities/${this.chapter}/${this.unit}/${this.lesson}`;
        break;
      case 'lesson':
      
        if (this.endOfBook){
          return "endOfBook";
        }

        if (this.lessonLink == undefined) this.lessonLink = `lesson/${this.chapter}/${this.unit}/${this.lesson}`;
        link = this.lessonLink;
        break;
      case 'textbook':
        link = `textbook/${this.chapter}/${this.unit}/${this.lesson}`;
        break;
    }
    if (this.isDialog) {
      this.router.navigate([link + '/' + Date.now()]);
      return;
    }
    return link;
  }

}

@Component({
  selector: 'app-lesson-end-dialog',
  templateUrl: './end.component.html',
  styleUrls: ['./end.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush,
})
export class EndComponentDialog extends EndComponent implements OnInit {
  constructor(public dialogRef: MdDialogRef<EndComponent>, private _router: Router, private _changeRef:ChangeDetectorRef, private _messageService: MessageService) {
    super(_router, _changeRef, _messageService);
    this.p_top = 100;
  }

  close(page, id){
    this.dialogRef.close(super.close(page, id));
  }
}

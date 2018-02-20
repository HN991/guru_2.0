import { ChangeDetectionStrategy, Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule, MdCheckbox } from '@angular/material';
import { MessageService} from '../../services/message.service';

declare var body;
@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntroComponent implements OnInit {

  @ViewChild('check') check:MdCheckbox;

  constructor(
    public dialogRef: MdDialogRef<IntroComponent>,
    public messageService: MessageService
  ) { }

  ngOnInit() {
  }

  ngAfterViewInit(){
    setTimeout(()=>{
      const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('app-intro');
      let appintroparent = bg.parentElement.parentElement;
      appintroparent.style.backgroundColor = '#62b5f7';

      appintroparent.style.padding = '10px';
      
      let tmph;

      /* if (body.offsetHeight > body.offsetWidth){
        tmph = body.offsetWidth * 0.7;
        appintro.parentElement.style.width = tmph + "px";
        appintro.parentElement.style.height = (tmph * 1.1) + "px";
      } else {
        tmph = body.offsetHeight * 0.9;
        appintro.parentElement.style.height = tmph + "px";
        appintro.parentElement.style.width = (tmph * 1.5) + "px";
      } */
    });
  }

  close(){
    this.dialogRef.close(this.check.checked)
  }

}

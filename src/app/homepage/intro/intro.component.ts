import { ChangeDetectionStrategy, Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule, MdCheckbox } from '@angular/material';
import { MessageService} from '../../services/message.service';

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
    private messageService: MessageService
  ) { }

  ngOnInit() {
  }

  ngAfterViewInit(){
    setTimeout(()=>{
      const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('app-intro');
      bg.parentElement.parentElement.style.backgroundColor = '#62b5f7';
    });
  }

  close(){
    this.dialogRef.close(this.check.checked)
  }

}

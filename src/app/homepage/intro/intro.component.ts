import { ChangeDetectionStrategy, Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { MatDialogRef, MatCheckbox } from '@angular/material';
import { MessageService} from '../../services/message.service';

declare var body;
@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntroComponent implements OnInit {

  @ViewChild('check', {static: false}) check:MatCheckbox;
  isMobile:boolean;
  image:string = "intro";
  layout:string = "row";
  
  constructor(
    public dialogRef: MatDialogRef<IntroComponent>,
    public messageService: MessageService
  ) {
    if (window['mobilecheck']()){
      this.isMobile = true; 
      this.layout = "column";
      this.image = "intro-mobile"
    }
  }

  ngOnInit() {
    
  }

  ngAfterViewInit(){
  
  }

  close(){
    this.dialogRef.close(this.check.checked)
  }

}

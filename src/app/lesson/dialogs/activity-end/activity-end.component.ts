import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit ,AfterViewInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'app-activity-end',
  templateUrl: './activity-end.component.html',
  styleUrls: ['./activity-end.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ActivityEndComponent implements OnInit {
  text :string;
  constructor(
    public dialogRef: MdDialogRef<ActivityEndComponent>,
    private changeRef:ChangeDetectorRef,
    private messageService: MessageService
) { }

  ngOnInit() {
  }
  ngAfterViewInit() {
    const bg: HTMLDivElement = <HTMLDivElement>document.getElementById('activity-end-comp');
    bg.parentElement.parentElement.style.position= 'relative';
    bg.parentElement.parentElement.style.overflow='hidden';
    bg.parentElement.parentElement.style.borderRadius= '6px';
    bg.parentElement.parentElement.style.padding='0px';
    bg.parentElement.parentElement.style.maxHeight='580px';
    bg.parentElement.parentElement.style.background='none';
    bg.parentElement.parentElement.style.boxShadow='none';
    this.changeRef.markForCheck();
  }
  response(response){
    this.dialogRef.close(response);
  }
}

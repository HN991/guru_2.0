import { ChangeDetectionStrategy, ChangeDetectorRef,
   Component, OnInit, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdInputModule } from '@angular/material';
import { MessageService }  from '../../../../services/message.service';

@Component({
  selector: 'bookmark-add-dialog',
  templateUrl: './add-dialog.component.html',
  styleUrls: ['./add-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddDialogComponent implements OnInit {
  public defaultValue = '';

  constructor(
    public dialogRef: MdDialogRef<AddDialogComponent>,
    private messageService: MessageService
  ) { }

  ngOnInit() {
  }
}

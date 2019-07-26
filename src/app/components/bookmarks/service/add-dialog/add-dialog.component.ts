import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material';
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
    public dialogRef: MatDialogRef<AddDialogComponent>,
    public messageService: MessageService
  ) { }

  ngOnInit() {
  }

  close(){
    this.dialogRef.close();
  }
}

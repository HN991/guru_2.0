import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
@Component({
  selector: 'app-modal-header',
  templateUrl: './modal-header.component.html',
  styleUrls: ['./modal-header.component.scss']
})
export class ModalHeaderComponent implements OnInit {

  @Input() title: any;
  @Output() callBack: EventEmitter<any> = new EventEmitter();

  constructor() { }

  ngOnInit() {

  }

  ngAfterViewInit() {
    console.log(this.title);
  }

  close(){
    this.callBack.emit('close');
  }
}

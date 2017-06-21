import { Component, OnInit, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  @Input() data: any;
  @Output() callBack:EventEmitter<Object> = new EventEmitter;
  @Input() loaded:boolean = false;

  constructor() { }

  ngOnInit() {
  }

}

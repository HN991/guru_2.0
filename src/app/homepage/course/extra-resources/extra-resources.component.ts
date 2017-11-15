import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-extra-resources',
  templateUrl: './extra-resources.component.html',
  styleUrls: ['./extra-resources.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,  
})
export class ExtraResourcesComponent implements OnInit {

  links:Array<any>;
  
  constructor() { }

  ngOnInit() {
  }

}

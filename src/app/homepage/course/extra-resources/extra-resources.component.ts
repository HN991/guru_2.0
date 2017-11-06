import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-extra-resources',
  templateUrl: './extra-resources.component.html',
  styleUrls: ['./extra-resources.component.scss']
})
export class ExtraResourcesComponent implements OnInit {

  links:Array<any>;
  
  constructor() { }

  ngOnInit() {
  }

}

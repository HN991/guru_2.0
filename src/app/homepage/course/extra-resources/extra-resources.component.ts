import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { MessageService} from '../../../services/message.service';

@Component({
  selector: 'app-extra-resources',
  templateUrl: './extra-resources.component.html',
  styleUrls: ['./extra-resources.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,  
})
export class ExtraResourcesComponent implements OnInit {

  links:Array<any>;
  
  constructor(public messageService: MessageService) { }

  ngOnInit() {

  }
  
  ngAfterViewInit()
  {
  }
}

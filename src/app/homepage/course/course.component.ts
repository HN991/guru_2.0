import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import { CourseDBService }        from '../../services/coursedb.service';
import { IconService }    from '../../services/icon.service';
import { PageService }    from '../../services/page.service';


@Component({
  selector: 'app-home-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.scss']
})
export class InfoComponent implements OnInit {
  @Input() data: any= {units: []};
  @Output() callBack: EventEmitter<Object> = new EventEmitter();
  poster: any = '';

  constructor(private courseDBService: CourseDBService,
    private iconService: IconService,
    private route: ActivatedRoute,
    private router: Router,
    private pageService: PageService
  ) { }

  subscriptions = [];

  ngOnInit() {
    this.subscriptions.push(this.route.params.subscribe((value: Params) => {
        this.courseDBService.getChapterById(value.id).then(data => {
          this.data = data;
          this.pageService.updatePageTitle(this.data.name);
          this.iconService.buildUnitIcon(this.data.icon);
          if (this.data.poster != undefined){
            this.poster = 'assets/data/' + this.data.id + '/' + this.data.poster;
          }
        });
    }));
  }

  showUnit(id: any){
    this.router.navigate(['unit', this.data.id,  id ]);
  }

  ngOnDestroy(){
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

}

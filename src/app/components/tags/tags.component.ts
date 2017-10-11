import { Component, OnInit, Output, EventEmitter  } from '@angular/core';
import { TagsService } from './service/tags-add-dialog.service';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { UserdbService }                  from '../../services/userdb.service';
@Component({
  selector: 'app-tags',
  templateUrl: './tags.component.html',
  styleUrls: ['./tags.component.scss']
})
export class TagsComponent implements OnInit {
 private userDB: UserdbService;
  @Output() callBack: EventEmitter<any> = new EventEmitter();

  alltags = [];

  constructor(
    private tagsService: TagsService,
    private router: Router
  ) { }

  ngOnInit() {
    TagsService.getAllTags().then((data: any) => this.alltags = data );
  }

  goto(index: number){
    // this.tagsService.getTags(index).then((result: any) => {
    //   console.log(result);
    //   this.callBack.emit('hide_tags');
    //   if (result.data.type == 'lesson'){
    //     this.router.navigate([`${result.data.url}/${result.data.slide}`]);
    //   }
    // });
  }

  remove(index: number){
    this.tagsService.remove(index);
  }


}

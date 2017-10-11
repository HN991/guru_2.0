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
selecttag:any =[];
selecttagindex:number;
  constructor(
    private tagsService: TagsService,
    private router: Router
  ) { }

  ngOnInit() {
     TagsService.getAllTags().then((val:any)=>{
        this.alltags=val;
      });
  }
  remove(tagid,index: number){
    this.tagsService.remove(tagid,index);
  }
  selectTag(index){
    this.selecttagindex =index;
    this.selecttag=this.alltags[index];
  }
  goto(index: number){
   // this.bookmarkService.getBookmark(index).then((result: any) => {
      let gotag=this.selecttag.link[index];
      this.callBack.emit('hide_tags');
      if (gotag.url.type == 'lesson'){
        this.router.navigate([`${gotag.url.url}`]);
      }
   // });
  }
}

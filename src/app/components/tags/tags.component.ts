import { Component, OnInit, Output, EventEmitter ,AfterViewInit } from '@angular/core';
import { TagsService } from './service/tags-add-dialog.service';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { UserdbService }                  from '../../services/userdb.service';
@Component({
  selector: 'app-tags',
  templateUrl: './tags.component.html',
  styleUrls: ['./tags.component.scss']
})
export class TagsComponent  {
  private userDB: UserdbService;
  @Output() callBack: EventEmitter<any> = new EventEmitter();
  subscriptions =[];
  alltags = [];
  selecttag:any =[];
  selecttagindex:number;
  
  constructor(
    private tagsService: TagsService,
    private router: Router
  ) {
    // this.subscriptions.push(
    //     this.tagsService.ADDTAGS.subscribe(data=>{
    //       tagsService.getAllTags().then((val:any)=>{
    //           this.alltags=val;
    //         }).catch(r=>console.log(r));
    //     })
    // );
    this.alltags=TagsService.alltags;
    this.subscriptions.push(
      this.tagsService.onChange.subscribe(data=>{
        this.alltags=data;
      })
    );
   }
   ngAfterViewInit() {
   
  }

  remove(tagid,index: number){
    this.tagsService.remove(tagid,index);
  }
  removetag(k){
    this.selecttag=this.alltags[k];
    this.tagsService.removetag(this.selecttag);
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
        this.router.navigate([`${gotag.url.url}/`+Date.now()]);
      }
   // });
  }

}

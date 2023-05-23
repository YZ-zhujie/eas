import { Component, OnInit} from '@angular/core';
import {PostService} from '../../../service/post.service';
import {Post} from '../../../entity/post';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
/**
 * 岗位index
 */
@Component({
  selector: 'app-index',
  templateUrl: './post-index.component.html',
  styleUrls: ['./post-index.component.css']
})
export class PostIndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size
  };

  page = new Page<Post>();
  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }

  load(): void {
    this.postService.page(this.param).subscribe( posts => {
      this.page = posts;
      console.log('总数' + this.page.totalElements);
    });
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.load();
  }

}

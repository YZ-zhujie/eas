import { Component, OnInit} from '@angular/core';
import {PostService} from '../../../service/post.service';
import {Post} from '../../../entity/post';

/**
 * 岗位index
 */
@Component({
  selector: 'app-index',
  templateUrl: './post-index.component.html',
  styleUrls: ['./post-index.component.css']
})
export class PostIndexComponent implements OnInit {
  posts = [] as Post[];
  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.postService.getAll().subscribe( posts => {
      this.posts = posts;
      console.log(this.posts);
    });
  }

}

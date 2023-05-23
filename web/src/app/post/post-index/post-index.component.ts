import { Component, OnInit, ViewChild} from '@angular/core';
import {CdkPortalOutlet, ComponentPortal} from '@angular/cdk/portal';
import { PostAddComponent} from '../post-add/post-add.component';
import { PostEditComponent} from '../post-edit/post-edit.component';
import {PostService} from '../../../service/post.service';
import {Post} from '../../../entity/post';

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

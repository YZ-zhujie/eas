import { Component, OnInit, ViewChild} from '@angular/core';
import {CdkPortalOutlet, ComponentPortal} from '@angular/cdk/portal';
import { PostAddComponent} from '../post-add/post-add.component';
import { PostEditComponent} from '../post-edit/post-edit.component';

@Component({
  selector: 'app-software-hardware-teacher-index',
  templateUrl: './post-index.component.html',
  styleUrls: ['./post-index.component.css']
})
export class PostIndexComponent implements OnInit {
  constructor() { }

  ngOnInit(): void {
  }

}

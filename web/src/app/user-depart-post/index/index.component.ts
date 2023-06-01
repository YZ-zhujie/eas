import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {UserDepartPost} from '../../../entity/user-depart-post';
import {UserDepartPostService} from '../../../service/user-depart-post.service';
/**
 * 用户部门岗位
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();
  page = new Page<UserDepartPost>();

  constructor(private userDepartPostService: UserDepartPostService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangPage(page: number): void {
    this.param.page = page;
    this.load();
  }

  onChangSize(size: number): void {
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.userDepartPostService.page(this.param)
      .subscribe(userDepartPost => {
        this.page = userDepartPost;
        console.log(this.page);
      });
  }

  /**
   * 查询
   */
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }

}

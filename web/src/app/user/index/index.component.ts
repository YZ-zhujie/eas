import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {User} from '../../../entity/user';
import {UserService} from '../../../service/user.service';

/**
 * 用户index
 */
@Component({
  selector: 'app-user-index',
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
  page = new Page<User>();
  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.load();
  }
  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }
  load(): void {
    this.userService.page(this.param).subscribe( users => {
      this.page = users;
    }, error =>  console.log('错误原因' + error));
  }
  onChangeSize(size: number): void {
    this.param.size = size;
    this.load();
  }
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }
}

import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {FormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {WechatUser} from '../../../entity/wechat-user';
import {WechatUserService} from '../../../service/wechat-user.service';
import {UserRole} from '../../../entity/user-role';
import {UserRoleService} from '../../../service/user-role.service';

/**
 * 用户角色index
 */
@Component({
  selector: 'app-user-role-index',
  templateUrl: './user-role-index.component.html',
  styleUrls: ['./user-role-index.component.css']
})
export class UserRoleIndexComponent implements OnInit {

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new FormControl();
  page = new Page<UserRole>();

  constructor(private userRoleService: UserRoleService) { }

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
    this.userRoleService.page(this.param)
      .subscribe(userRole => {
        this.page = userRole;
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

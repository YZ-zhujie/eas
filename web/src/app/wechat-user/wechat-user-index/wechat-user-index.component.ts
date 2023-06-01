import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {WechatUserService} from '../../../service/wechat-user.service';
import {WechatUser} from '../../../entity/wechat-user';
/**
 * 微信用户index
 */
@Component({
  selector: 'app-wechat-user-index',
  templateUrl: './wechat-user-index.component.html',
  styleUrls: ['./wechat-user-index.component.css']
})
export class WechatUserIndexComponent implements OnInit {

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();
  page = new Page<WechatUser>();

  constructor(private wechatUserService: WechatUserService) { }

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
    this.wechatUserService.page(this.param)
      .subscribe(wechatUser => {
        this.page = wechatUser;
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

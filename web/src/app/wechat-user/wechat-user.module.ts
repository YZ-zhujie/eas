import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WechatUserIndexComponent } from './wechat-user-index/wechat-user-index.component';

/**
 * 微信用户模块
 */
@NgModule({
  declarations: [WechatUserIndexComponent],
  imports: [
    CommonModule
  ]
})
export class WechatUserModule { }

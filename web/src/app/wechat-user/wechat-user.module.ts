import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WechatUserIndexComponent } from './wechat-user-index/wechat-user-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';

/**
 * 微信用户模块
 */
@NgModule({
  declarations: [WechatUserIndexComponent],
  imports: [
    CommonModule,
    YzPageModule,
    FormsModule,
    RouterModule,
    YzSizeModule,
    ReactiveFormsModule
  ]
})
export class WechatUserModule { }

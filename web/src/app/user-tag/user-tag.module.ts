import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {UserTagRoutingModule} from './user-tag-routing.module';

/**
 * 用户标签模块
 */

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    UserTagRoutingModule
  ]
})
export class UserTagModule { }

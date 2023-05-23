import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {UserRoutingModule} from './user-routing.module';

/**
 * 用户模块
 */

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    UserRoutingModule
  ]
})
export class UserModule { }

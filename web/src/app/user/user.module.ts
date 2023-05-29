import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {UserRoutingModule} from './user-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ApiDemoModule} from '../../api/api.demo.module';

/**
 * 用户模块
 */

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    UserRoutingModule,
    YzPageModule,
    FormsModule,
    YzSizeModule,
    FormsModule,
    ApiDemoModule,
    ReactiveFormsModule
  ]
})
export class UserModule { }

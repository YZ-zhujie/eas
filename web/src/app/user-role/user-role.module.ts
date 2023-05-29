import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoleIndexComponent } from './user-role-index/user-role-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {ReactiveFormsModule} from '@angular/forms';

/**
 * 用户角色模型
 */
@NgModule({
  declarations: [UserRoleIndexComponent],
  imports: [
    CommonModule,
    YzSizeModule,
    YzPageModule,
    ReactiveFormsModule
  ]
})
export class UserRoleModule { }

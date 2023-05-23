import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthorityRoleIndexComponent } from './authority-role-index/authority-role-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {AuthorityRoleRoutingModule} from './authority-role-routing.module';

/**
 * 权限角色模块
 */
@NgModule({
  declarations: [AuthorityRoleIndexComponent],
  imports: [
    CommonModule,
    YzSizeModule,
    AuthorityRoleRoutingModule,
    YzPageModule
  ]
})
export class AuthorityRoleModule { }

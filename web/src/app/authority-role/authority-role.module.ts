import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthorityRoleIndexComponent } from './authority-role-index/authority-role-index.component';


/**
 * 权限角色模块
 */
@NgModule({
  declarations: [AuthorityRoleIndexComponent],
  imports: [
    CommonModule
  ]
})
export class AuthorityRoleModule { }

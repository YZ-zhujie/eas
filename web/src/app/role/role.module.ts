import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoleIndexComponent } from './role-index/role-index.component';

/**
 * 角色模块
 */
@NgModule({
  declarations: [RoleIndexComponent],
  imports: [
    CommonModule
  ]
})
export class RoleModule { }

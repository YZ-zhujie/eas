import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrganizationComponent } from './organization/organization.component';


/**
 * 组织（部门）模块
 */
@NgModule({
  declarations: [OrganizationComponent],
  imports: [
    CommonModule
  ]
})
export class OrganizationModule { }

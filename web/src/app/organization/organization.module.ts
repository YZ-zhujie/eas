import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {OrganizationIndexComponent} from './organization-index/organization-index.component';


/**
 * 组织（部门）模块
 */
@NgModule({
  declarations: [OrganizationIndexComponent],
  imports: [
    CommonModule
  ]
})
export class OrganizationModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrganizationIndexComponent } from './organization-index/organization-index.component';
import { OrganizationAddComponent } from './organization-add/organization-add.component';
import { OrganizationEditComponent } from './organization-edit/organization-edit.component';
import {OrganizationRoutingModule} from './organization-routing.module';


/**
 * 组织（部门）模块
 */
@NgModule({
  declarations: [OrganizationIndexComponent, OrganizationAddComponent, OrganizationEditComponent],
  imports: [
    CommonModule,
    OrganizationRoutingModule
  ]
})
export class OrganizationModule { }

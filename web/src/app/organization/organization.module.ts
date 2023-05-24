import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {OrganizationIndexComponent} from './organization-index/organization-index.component';
import {OrganizationRoutingModule} from './organization-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';


/**
 * 组织（部门）模块
 */
@NgModule({
  declarations: [OrganizationIndexComponent],
  imports: [
    CommonModule,
    OrganizationRoutingModule,
    YzPageModule,
    YzSizeModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class OrganizationModule { }

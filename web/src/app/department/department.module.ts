import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {DepartmentRoutingModule} from './department-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {DepartmentIndexComponent} from './department-index/department-index.component';
import {ShareModule} from '../share/share.module';


/**
 * 组织（部门）模块
 */
@NgModule({
  declarations: [DepartmentIndexComponent],
  imports: [
    CommonModule,
    DepartmentRoutingModule,
    YzPageModule,
    YzSizeModule,
    FormsModule,
    ReactiveFormsModule,
    ShareModule
  ]
})
export class DepartmentModule { }

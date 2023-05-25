import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
import {YzPageComponent, YzPageModule, YzSizeComponent, YzSizeModule} from '@yunzhi/ng-common';
import {ShareModule} from '../share/share.module';

/**
 * 部门岗位模块
 */

@NgModule({
  declarations: [IndexComponent, YzSizeComponent, YzPageComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    YzPageModule,
    YzSizeModule,
    ShareModule
  ]
})
export class DepartmentalPositionModule { }

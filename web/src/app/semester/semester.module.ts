import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SemesterRoutingModule } from './semester-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {ShareModule} from '../share/share.module';
import {ReactiveFormsModule} from '@angular/forms';

/**
 * 学期模块
 */

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    SemesterRoutingModule,
    YzSizeModule,
    YzPageModule,
    ShareModule,
    ReactiveFormsModule
  ]
})
export class SemesterModule { }

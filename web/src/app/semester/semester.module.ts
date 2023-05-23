import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SemesterRoutingModule } from './semester-routing.module';

/**
 * 学期模块
 */

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    SemesterRoutingModule
  ]
})
export class SemesterModule { }

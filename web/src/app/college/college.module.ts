import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {CollegeRoutingModule} from './college-routing.module';

/**
 * 学院模块
 */

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    CollegeRoutingModule
  ]
})
export class CollegeModule { }

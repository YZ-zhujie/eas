import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {CollegeRoutingModule} from './college-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {ReactiveFormsModule} from '@angular/forms';

/**
 * 学院模块
 */

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    CollegeRoutingModule,
    YzPageModule,
    YzSizeModule,
    ReactiveFormsModule
  ]
})
export class CollegeModule { }

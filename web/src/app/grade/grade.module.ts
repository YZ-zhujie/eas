import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {GradeIndexComponent} from './grade-index/grade-index.component';
import {GradeRoutingModule} from './grade-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

/**
 * 年级模块
 */
@NgModule({
  declarations: [GradeIndexComponent],
  imports: [
    CommonModule,
    GradeRoutingModule,
    YzSizeModule,
    YzPageModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class GradeModule { }

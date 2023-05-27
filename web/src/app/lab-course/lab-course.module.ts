import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabCourseIndexComponent } from './lab-course-index/lab-course-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';


/**
 * 实验课程模块
 */
@NgModule({
  declarations: [LabCourseIndexComponent],
  imports: [
    CommonModule,
    YzPageModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    YzSizeModule,
  ]
})
export class LabCourseModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabCourseComponent } from './lab-course/lab-course.component';
import { LabCourseIndexComponent } from './lab-course-index/lab-course-index.component';


/**
 * 实验课程模块
 */
@NgModule({
  declarations: [LabCourseComponent, LabCourseIndexComponent],
  imports: [
    CommonModule
  ]
})
export class LabCourseModule { }

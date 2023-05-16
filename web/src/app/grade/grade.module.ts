import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {GradeIndexComponent} from './grade-index/grade-index.component';



/**
 * 年级模块
 */
@NgModule({
  declarations: [GradeIndexComponent],
  imports: [
    CommonModule
  ]
})
export class GradeModule { }

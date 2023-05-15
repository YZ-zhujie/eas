import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {GradeIndexComponent} from './grade-index/grade-index.component';
import {RouterModule} from '@angular/router';
import {GradeRoutingModule} from './grade-routing.module';



/**
 * 年级模块
 */
@NgModule({
  declarations: [GradeIndexComponent],
  imports: [
    CommonModule,
    GradeRoutingModule
  ]
})
export class GradeModule { }

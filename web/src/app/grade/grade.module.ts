import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';


/**
 * 年级模块
 */
@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule
  ]
})
export class GradeModule { }

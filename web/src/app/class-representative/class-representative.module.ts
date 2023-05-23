import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClassRepresentativeIndexComponent } from './class-representative-index/class-representative-index.component';
import {RouterModule} from '@angular/router';

/**
 * 课代表模块
 */
@NgModule({
  declarations: [ClassRepresentativeIndexComponent],
  imports: [
    CommonModule,
    RouterModule
  ]
})
export class ClassRepresentativeModule { }

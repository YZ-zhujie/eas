import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {StudentRoutingModule} from './student-routing.module';
import {StudentIndexComponent} from './student-index/student-index.component';


/**
 * 学生模块
 */
@NgModule({
  declarations: [StudentIndexComponent],
  imports: [
    CommonModule,
    StudentRoutingModule
  ]
})
export class StudentModule {
}

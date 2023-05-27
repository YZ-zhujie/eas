import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {StudentIndexComponent} from './student-index/student-index.component';
import {StudentRoutingModule} from './student-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

/**
 * 学生模块
 */
@NgModule({
  declarations: [StudentIndexComponent],
  imports: [
    CommonModule,
    StudentRoutingModule,
    YzPageModule,
    FormsModule,
    YzSizeModule,
    ReactiveFormsModule,
  ]
})
export class StudentModule {
}

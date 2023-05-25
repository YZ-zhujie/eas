import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeacherIndexComponent } from './teacher-index/teacher-index.component';
import {TeacherRoutingModule} from './teacher-routing.module';
import { TeacherAddComponent } from './teacher-add/teacher-add.component';
import { TeacherEditComponent } from './teacher-edit/teacher-edit.component';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {DynamicFormModule} from '../../common/dynamic-form/dynamic-form.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';


/**
 * 教师模块
 */
@NgModule({
  declarations: [TeacherIndexComponent, TeacherAddComponent, TeacherEditComponent],
  imports: [
    CommonModule,
    TeacherRoutingModule,
    DialogEntryModule,
    DynamicFormModule,
    FormsModule,
    YzSizeModule,
    YzPageModule,
    ReactiveFormsModule
  ]
})
export class TeacherModule { }

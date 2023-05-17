<<<<<<< HEAD
import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TeacherRoutingModule} from '../teacher/teacher-routing.module';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {DynamicFormModule} from '../../common/dynamic-form/dynamic-form.module';
import {TestItemIndexComponent} from './test-item-index/test-item-index.component';
import {TestItemRoutingModule} from './test-item-routing.module';



@NgModule({
  declarations: [TestItemIndexComponent],
  imports: [
    CommonModule,
    TestItemRoutingModule,
    DialogEntryModule,
    DynamicFormModule
=======
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {TestItemRoutingModule} from './test-item-routing.module';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';

/**
 * 实验项目模块
 */
@NgModule({
  declarations: [IndexComponent, AddComponent, EditComponent],
  imports: [
    CommonModule,
    TestItemRoutingModule
>>>>>>> origin/22
  ]
})
export class TestItemModule { }

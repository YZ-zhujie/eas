<<<<<<< HEAD
=======
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {TestItemRoutingModule} from './test-item-routing.module';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {RouterModule} from '@angular/router';
>>>>>>> origin/24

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
<<<<<<< HEAD
=======
    DialogEntryModule
    // RouterModule
>>>>>>> origin/24
  ]
})
export class TestItemModule { }

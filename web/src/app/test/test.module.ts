import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TestRoutingModule} from './test-routing.module';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {TestIndexComponent} from './test-index/test-index.component';
import {TestAddComponent} from './test-add/test-add.component';
import {TestEditComponent} from './test-edit/test-edit.component';
import {ReactiveFormsModule} from '@angular/forms';
import {SoftwareHardwareModule} from '../software-hardware/software-hardware.module';



@NgModule({
  declarations: [TestIndexComponent, TestAddComponent, TestEditComponent],
  exports: [
    TestAddComponent
  ],
  imports: [
    CommonModule,
    TestRoutingModule,
    DialogEntryModule,
    ReactiveFormsModule,
    SoftwareHardwareModule
  ]
})
export class TestModule { }

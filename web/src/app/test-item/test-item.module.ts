import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {TestItemRoutingModule} from './test-item-routing.module';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {RouterModule} from '@angular/router';

/**
 * 实验项目模块
 */
@NgModule({
  declarations: [IndexComponent, AddComponent, EditComponent],
  imports: [
    CommonModule,
    TestItemRoutingModule,
    DialogEntryModule
    // RouterModule
  ]
})
export class TestItemModule { }

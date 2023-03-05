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
  ]
})
export class TestItemModule { }

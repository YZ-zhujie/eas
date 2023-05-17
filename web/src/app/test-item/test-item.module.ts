import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TestItemIndexComponent} from './test-item-index/test-item-index.component';
import {TestItemRoutingModule} from './test-item-routing.module';

/**
 * 实验项目模块
 */

@NgModule({
  declarations: [TestItemIndexComponent],
  imports: [
    CommonModule,
    TestItemRoutingModule
  ]
})
export class TestItemModule { }

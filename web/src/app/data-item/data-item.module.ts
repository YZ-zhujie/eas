import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {DataItemRoutingModule} from './data-item-routing.module';


/**
 * 数据项模块
 */
@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    DataItemRoutingModule
  ]
})
export class DataItemModule { }

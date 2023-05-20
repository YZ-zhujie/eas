import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {DataSetRoutingModule} from "./data-set-routing.module";


/**
 * 数据项
 */
@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    DataSetRoutingModule
  ]
})
export class DataSetModule { }

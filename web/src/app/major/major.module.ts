import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MajorIndexComponent } from './major-index/major-index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';


/**
 * 系(专业)模块
 */
@NgModule({
  declarations: [MajorIndexComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    YzSizeModule,
    YzPageModule,
    FormsModule
  ]
})
export class MajorModule { }

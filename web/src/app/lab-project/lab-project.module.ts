import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabProjectIndexComponent } from './lab-project-index/lab-project-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';

/**
 * 实验项目模块
 */
@NgModule({
  declarations: [LabProjectIndexComponent],
  imports: [
    CommonModule,
    YzSizeModule,
    YzPageModule
  ]
})
export class LabProjectModule { }

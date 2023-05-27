import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabPaperIndexComponent } from './lab-paper-index/lab-paper-index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
import {YzSizeModule} from '@yunzhi/ng-common';


/**
 * 实验报告模块
 */
@NgModule({
  declarations: [LabPaperIndexComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    YzSizeModule
  ]
})
export class LabPaperModule { }

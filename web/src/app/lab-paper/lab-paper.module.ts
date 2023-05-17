import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabPaperIndexComponent } from './lab-paper-index/lab-paper-index.component';


/**
 * 实验报告模块
 */
@NgModule({
  declarations: [LabPaperIndexComponent],
  imports: [
    CommonModule
  ]
})
export class LabPaperModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessRecordsIndexComponent } from './access-records-index/access-records-index.component';

/**
 * 访问记录模块
 */
@NgModule({
  declarations: [AccessRecordsIndexComponent],
  imports: [
    CommonModule
  ]
})
export class AccessRecordsModule { }

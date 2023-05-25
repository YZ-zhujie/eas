import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessRecordsIndexComponent } from './access-records-index/access-records-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';

/**
 * 访问记录模块
 */
@NgModule({
  declarations: [AccessRecordsIndexComponent],
  imports: [
    CommonModule,
    YzSizeModule,
    YzPageModule
  ]
})
export class AccessRecordsModule { }

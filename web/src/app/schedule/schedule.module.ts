import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScheduleIndexComponent } from './schedule-index/schedule-index.component';
import {ScheduleRoutingModule} from './schedule-routing.module';



/**
 * 排课模块
 */
@NgModule({
  declarations: [ScheduleIndexComponent],
  imports: [
    CommonModule,
    ScheduleRoutingModule
  ]
})
export class ScheduleModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScheduleIndexComponent } from './schedule-index/schedule-index.component';
import { ScheduleAddComponent } from './schedule-add/schedule-add.component';
import { ScheduleEditComponent } from './schedule-edit/schedule-edit.component';
import { ScheduleRoutingModule} from './schedule-routing.module';

/**
 * 排课模块
 */
@NgModule({
  declarations: [ScheduleIndexComponent, ScheduleAddComponent, ScheduleEditComponent],
  imports: [
    CommonModule,
    ScheduleRoutingModule
  ]
})
export class ScheduleModule { }

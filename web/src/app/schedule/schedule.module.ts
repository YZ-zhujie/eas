import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScheduleIndexComponent } from './schedule-index/schedule-index.component';
<<<<<<< HEAD
import {ScheduleRoutingModule} from './schedule-routing.module';

=======
import { ScheduleAddComponent } from './schedule-add/schedule-add.component';
import { ScheduleEditComponent } from './schedule-edit/schedule-edit.component';
import { ScheduleRoutingModule} from './schedule-routing.module';
>>>>>>> origin/24

/**
 * 排课模块
 */
@NgModule({
<<<<<<< HEAD
  declarations: [ScheduleIndexComponent],
=======
  declarations: [ScheduleIndexComponent, ScheduleAddComponent, ScheduleEditComponent],
>>>>>>> origin/24
  imports: [
    CommonModule,
    ScheduleRoutingModule
  ]
})
export class ScheduleModule { }

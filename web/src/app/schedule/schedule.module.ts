import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScheduleIndexComponent } from './schedule-index/schedule-index.component';
import {ScheduleRoutingModule} from './schedule-routing.module';
import { ScheduleAddComponent } from './schedule-add/schedule-add.component';
import { ScheduleEditComponent } from './schedule-edit/schedule-edit.component';
import {DateModule} from '../../common/data/date.module';
import {ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {MatDialogModule} from '@angular/material/dialog';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';


/**
 * 排课模块
 */
@NgModule({
  declarations: [ScheduleIndexComponent, ScheduleAddComponent, ScheduleEditComponent],
  imports: [
    CommonModule,
    ScheduleRoutingModule,
    DateModule,
    ReactiveFormsModule,
    MatButtonModule,
    DialogEntryModule,
    MatDialogModule,
    YzSizeModule,
    YzPageModule
  ]
})
export class ScheduleModule { }

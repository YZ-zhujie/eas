import { NgModule } from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ScheduleIndexComponent} from './schedule-index/schedule-index.component';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';
import {ScheduleAddComponent} from './schedule-add/schedule-add.component';
import {ScheduleEditComponent} from './schedule-edit/schedule-edit.component';


const routes: Routes = [
  {
    path: '',
    component: ScheduleIndexComponent,
    children: [
      {
        path: 'add',
        component: DialogEntryComponent,
        data: {
          component: ScheduleAddComponent
        }
      },
      {
        path: 'edit/:ScheduleId',
        component: DialogEntryComponent,
        data: {
          component: ScheduleEditComponent
        }
      }
    ]
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class ScheduleRoutingModule { }

import { NgModule } from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ScheduleIndexComponent} from './schedule-index/schedule-index.component';


const routes: Routes = [
  {
    path: '',
    component: ScheduleIndexComponent,
    data: {
      title: '首页'
    },
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class ScheduleRoutingModule { }

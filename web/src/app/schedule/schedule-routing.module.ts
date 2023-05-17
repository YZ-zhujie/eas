<<<<<<< HEAD
import { NgModule } from '@angular/core';
=======
import {NgModule} from '@angular/core';
>>>>>>> origin/24
import {RouterModule, Routes} from '@angular/router';
import {ScheduleIndexComponent} from './schedule-index/schedule-index.component';

const routes: Routes = [
  {
    path: '',
    component: ScheduleIndexComponent,
    data: {
      title: '首页'
    }
  }
];
<<<<<<< HEAD

=======
>>>>>>> origin/24
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
<<<<<<< HEAD
  exports: [RouterModule]
})
export class ScheduleRoutingModule { }
=======
  exports: []
})
export class ScheduleRoutingModule {}
>>>>>>> origin/24

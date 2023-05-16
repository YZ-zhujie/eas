import {RouterModule, Routes} from '@angular/router';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';
import {TeacherAddComponent} from '../teacher/teacher-add/teacher-add.component';
import {TeacherEditComponent} from '../teacher/teacher-edit/teacher-edit.component';
import {NgModule} from '@angular/core';
import {TestItemIndexComponent} from './test-item-index/test-item-index.component';

const routes: Routes = [
  {
    path: '',
    component: TestItemIndexComponent,
    data: {
      title: '首页'
    },
    children: [
    ]
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class TestItemRoutingModule{ }

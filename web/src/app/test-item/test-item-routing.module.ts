
import {RouterModule, Routes} from '@angular/router';
<<<<<<< HEAD
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';
import {TeacherAddComponent} from '../teacher/teacher-add/teacher-add.component';
import {TeacherEditComponent} from '../teacher/teacher-edit/teacher-edit.component';
import {NgModule} from '@angular/core';
import {TestItemIndexComponent} from './test-item-index/test-item-index.component';
=======
import {IndexComponent} from './index/index.component';
import {AddComponent} from './add/add.component';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';
import {EditComponent} from './edit/edit.component';

>>>>>>> origin/24


const routes: Routes = [
  {
    path: '',

    component: TestItemIndexComponent,
    data: {
      title: '首页'
    },

    children: [
      {
        path: 'add',
        component: DialogEntryComponent,
        data: {
          component: AddComponent
        }
      },
      {
        path: 'schedule-edit/:shId',
        component: DialogEntryComponent,
        data: {
          component: EditComponent
        }
      }

    ]
  }
];


@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
<<<<<<< HEAD

=======
>>>>>>> origin/24
  exports: [RouterModule]
})
export class TestItemRoutingModule{ }

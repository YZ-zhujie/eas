import { NgModule } from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {TestIndexComponent} from './test-index/test-index.component';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';
import {TestAddComponent} from './test-add/test-add.component';
import {TestEditComponent} from './test-edit/test-edit.component';


const routes: Routes = [
  {
    path: '',
    component: TestIndexComponent,
    children: [
      {
        path: 'add',
        component: DialogEntryComponent,
        data: {
          component: TestAddComponent
        }
      },
      {
        path: 'edit/:id',
        component: DialogEntryComponent,
        data: {
          component: TestEditComponent
        }
      }
    ]
  },
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class TestRoutingModule { }

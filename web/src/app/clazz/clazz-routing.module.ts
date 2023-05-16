import { NgModule } from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ClazzIndexComponent} from './clazz-index/clazz-index.component';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';
import {ClazzAddComponent} from './clazz-add/clazz-add.component';
import {ClazzEditComponent} from './clazz-edit/clazz-edit.component';


const routes: Routes = [
  {
    path: '',
    component: ClazzIndexComponent,
    children: [
      {
        path: 'add',
        component: DialogEntryComponent,
        data: {
          component: ClazzAddComponent
        }
      },
      {
        path: 'edit/:id',
        component: DialogEntryComponent,
        data: {
          component: ClazzEditComponent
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
export class ClazzRoutingModule { }

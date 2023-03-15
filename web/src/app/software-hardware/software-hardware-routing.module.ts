import { NgModule } from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {SoftwareHardwareIndexComponent} from './software-hardware-index/software-hardware-index.component';
import {SoftwareHardwareAddComponent} from './software-hardware-add/software-hardware-add.component';
import {SoftwareHardwareEditComponent} from './software-hardware-edit/software-hardware-edit.component';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';

const routes: Routes = [
  {
    path: '',
    component: SoftwareHardwareIndexComponent,
    data: {
      title: '首页'
    },
    children: [
      {
        path: 'add',
        component: DialogEntryComponent,
        data: {
          component: SoftwareHardwareAddComponent
        }
      },
      {
        path: 'software-hardware-teacher-edit/:shId',
        component: DialogEntryComponent,
        data: {
          component: SoftwareHardwareEditComponent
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
export class SoftwareHardwareRoutingModule { }

import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AuditIndexComponent} from './audit-index/audit-index.component';
import {AuditTaskComponent} from './audit-task/audit-task.component';
import {AuditApplyComponent} from './audit-apply/audit-apply.component';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry.component';
import {AuditApplyAddComponent} from './audit-apply-add/audit-apply-add.component';
import {ControlCenterComponent} from './control-center/control-center.component';

const routes: Routes = [
  {
    path: '',
    component: ControlCenterComponent,
    children: [
      {
        path: '',
        component: AuditIndexComponent
      },
      {
        path: 'task',
        component: AuditTaskComponent,
      },
      {
        path: 'apply',
        component: AuditApplyComponent,
        children: [
          {
            path: 'add',
            component: DialogEntryComponent,
            data: {
              component: AuditApplyAddComponent
            }
          }
        ]
      },
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuditRoutingModule {
}

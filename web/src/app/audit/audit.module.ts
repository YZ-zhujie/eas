import {NgModule} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditIndexComponent } from './audit-index/audit-index.component';
import {AuditRoutingModule} from './audit-routing.module';
import {ReactiveFormsModule} from '@angular/forms';
import { AuditTaskComponent } from './audit-task/audit-task.component';
import {AuditService} from './audit-service';
import { AuditApplyComponent } from './audit-apply/audit-apply.component';
import { AuditApplyAddComponent } from './audit-apply-add/audit-apply-add.component';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import { ControlCenterComponent } from './control-center/control-center.component';
import {PipeModule} from '../../pipe/pipe.module';



@NgModule({
  declarations: [AuditIndexComponent, AuditTaskComponent, AuditApplyComponent, AuditApplyAddComponent, ControlCenterComponent],
  imports: [
    CommonModule,
    AuditRoutingModule,
    ReactiveFormsModule,
    DialogEntryModule,
    PipeModule
  ],
  providers: [
    AuditService
  ]
})
export class AuditModule {
}

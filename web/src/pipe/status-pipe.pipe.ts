import { Pipe, PipeTransform } from '@angular/core';
import {AuditStatus} from '../entity/audit/audit-status';
import {ApplyStatus} from '../entity/audit/apply-status';

@Pipe({
  name: 'statusPipe'
})
export class StatusPipePipe implements PipeTransform {

  transform(value: AuditStatus | ApplyStatus, ...args: boolean[]): string {
    if (args.length > 0 && !args[0]) {
      return this.getApplyStatusDescription(value);
    } else {
      return this.getAuditStatusDescription(value);
    }
  }

  private getAuditStatusDescription(value: AuditStatus | ApplyStatus): string {
    if (value === AuditStatus.auditing.value) {
      return AuditStatus.auditing.description;
    }
    if (value === AuditStatus.willAudit.value) {
      return AuditStatus.willAudit.description;
    }
    if (value === AuditStatus.alreadyAudit.value) {
      return AuditStatus.alreadyAudit.description;
    }
    return '';
  }

  private getApplyStatusDescription(value: AuditStatus | ApplyStatus): string {
    if (value === ApplyStatus.auditing.value) {
      return ApplyStatus.auditing.description;
    }
    if (value === ApplyStatus.unSubmit.value) {
      return ApplyStatus.unSubmit.description;
    }
    if (value === ApplyStatus.alreadyAudit.value) {
      return ApplyStatus.alreadyAudit.description;
    }
    return '';
  }
}

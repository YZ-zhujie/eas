import { Pipe, PipeTransform } from '@angular/core';
import {AuditType} from '../entity/audit/audit-type';

@Pipe({
  name: 'nodeType'
})
export class NodeTypePipe implements PipeTransform {

  transform(value: AuditType, ...args: unknown[]): string {
    if (value === AuditType.user.value) {
      return AuditType.user.description;
    }
    if (value === AuditType.post.value) {
      return AuditType.post.description;
    }
    if (value === AuditType.organizationPost.value) {
      return AuditType.organizationPost.description;
    }
    return '';
  }

}

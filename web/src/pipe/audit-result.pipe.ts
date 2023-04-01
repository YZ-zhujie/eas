import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'auditResult'
})
export class AuditResultPipe implements PipeTransform {

  transform(value: boolean, ...args: unknown[]): string {
    if (value) {
      return '同意';
    } else {
      return '不同意';
    }
  }

}

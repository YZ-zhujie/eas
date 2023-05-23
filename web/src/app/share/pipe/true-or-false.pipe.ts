import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trueOrFalse'
})
export class TrueOrFalsePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return value ? '是' : '否';
  }

}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'typeTransform'
})
export class TypeTransformPipe implements PipeTransform {

  transform(type: string): string {
    if (type === 'clazz') {
      return '班级';
    }
    if (type === 'grade') {
      return '年级';
    }
    if (type === 'major') {
      return '系';
    }
    if (type === 'school') {
      return '学院';
    }
    return '类型不正确';
  }

}

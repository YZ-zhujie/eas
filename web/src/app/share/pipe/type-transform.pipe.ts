import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'typeTransform'
})
export class TypeTransformPipe implements PipeTransform {

  transform(type: 'clazz' | 'grade' | 'major' | 'school'): string {
    switch (type) {
      case 'clazz':
        return '班级';
      case 'grade':
        return '年级';
      case 'major':
        return '系';
      case 'school':
        return '学院';
      default:
        return '';
    }
  }

}

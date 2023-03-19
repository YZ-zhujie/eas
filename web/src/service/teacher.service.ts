import {Injectable} from '@angular/core';
import {DynamicFormInterface} from '../interface/dynamic-form.interface';
import {Teacher} from '../entity/Teacher';
import {FormInfo} from '../entity/form-info';
import {CommonService} from './common.service';
import {MockApply} from '../assets/mock-form-data';

@Injectable({
  providedIn: 'root'
})
export class TeacherService implements DynamicFormInterface<Teacher> {
  convertFromFormInfos(formInfos: FormInfo<any>[]): Teacher[] {
    return [];
  }

  convertToFormInfos(teacher: Teacher): FormInfo<any>[] {
    const apply = MockApply;
    const formInfos: FormInfo<any>[] = [];
    apply.fieldRecords.forEach(fieldRecord => {
      formInfos.push(new FormInfo({
        value: fieldRecord.value,
        key: fieldRecord.field.name,
        label: fieldRecord.field.name,
        order: fieldRecord.field.weight,
        controlType: fieldRecord.field.fieldType.type,
      }));
    });
    console.log('secondWay', apply, formInfos);
    return formInfos.sort((a, b) => a.order - b.order);
  }


  firstWay(teacher: Teacher): FormInfo<any>[] {
    const formInfos = CommonService.convertUserToFormInfos(teacher);
    formInfos.push(
      new FormInfo<any>({
        value: teacher.jobNumber,
        key: 'jobNumber',
        controlType: 'textbox',
        type: 'number',
        label: '工号',
      })
    );
    console.log('convertToFormInfos', formInfos);
    return formInfos.sort((a, b) => a.order - b.order);
  }

}

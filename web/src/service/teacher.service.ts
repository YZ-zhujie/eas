import {Injectable} from '@angular/core';
import {DynamicFormInterface} from '../interface/dynamic-form.interface';
import {Teacher} from '../entity/Teacher';
import {FormInfo} from '../entity/form-info';
import {CommonService} from './common.service';

@Injectable({
  providedIn: 'root'
})
export class TeacherService implements DynamicFormInterface<Teacher> {
  convertFromFormInfos(formInfos: FormInfo<any>[]): Teacher[] {
    return [];
  }

  convertToFormInfos(teacher: Teacher): FormInfo<any>[] {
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

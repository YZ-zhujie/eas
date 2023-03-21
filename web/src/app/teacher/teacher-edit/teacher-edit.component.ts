import { Component, OnInit } from '@angular/core';
import {FormInfo} from '../../../entity/form-info';
import {MockApply, MockApplyType} from '../../../assets/mock-form-data';
import {DynamicOptionControls} from '../../../common/dynamic-form/field/components/control-type-list.config';
import {DynamicFormService} from '../../../service/dynamic-form.service';

@Component({
  selector: 'app-edit',
  templateUrl: './teacher-edit.component.html',
  styleUrls: ['./teacher-edit.component.css']
})
export class TeacherEditComponent implements OnInit {
  teacherId: number | undefined;

  forms: FormInfo<any>[] = [];

  constructor(private dynamicFormService: DynamicFormService) { }

  ngOnInit(): void {
    this.forms = this.dynamicFormService.getFormInfos(MockApply);
  }

  // convertToFormInfos(): FormInfo<any>[] {
  //   const apply = MockApply;
  //   const formInfos: FormInfo<any>[] = [];
  //   apply.fieldRecords.forEach(fieldRecord => {
  //     const formInfo = new FormInfo({
  //       key: fieldRecord.field.key,
  //       label: fieldRecord.field.label,
  //       weight: fieldRecord.field.weight,
  //       controlType: fieldRecord.field.fieldType.type,
  //       type: fieldRecord.field.type,
  //       value: fieldRecord.value
  //     });
  //     if (DynamicOptionControls.includes(fieldRecord.field.fieldType.type)) {
  //       formInfo.options = fieldRecord.field.dataSet.dataItems.map((item) => {
  //         return {value: item.id, label: item.name, weight: item.weight};
  //       });
  //     }
  //     formInfos.push(formInfo);
  //   });
  //   return formInfos.sort((a, b) => b.weight - a.weight);
  // }
}

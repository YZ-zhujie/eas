import {Component, OnInit} from '@angular/core';
import {FormInfo} from '../../../entity/form-info';
import {MockApplyType} from '../../../assets/mock-form-data';
import {DynamicOptionControls} from '../../../common/dynamic-form/field/components/control-type-list.config';
import {DynamicFormService} from '../../../service/dynamic-form.service';

@Component({
  selector: 'app-software-hardware-teacher-add',
  templateUrl: './teacher-add.component.html',
  styleUrls: ['./teacher-add.component.css']
})
export class TeacherAddComponent implements OnInit {

  forms: FormInfo<any>[] = [];

  constructor(private dynamicFormService: DynamicFormService) { }

  ngOnInit(): void {
    this.forms = this.dynamicFormService.getFormInfos(MockApplyType);
  }


  // convertToFormInfos(): FormInfo<any>[] {
  //   const applyType = MockApplyType;
  //   const formInfos: FormInfo<any>[] = [];
  //   applyType.fields.forEach(field => {
  //     const formInfo = new FormInfo({
  //       key: field.key,
  //       label: field.label,
  //       weight: field.weight,
  //       controlType: field.fieldType.type,
  //       type: field.type
  //     });
  //     if (DynamicOptionControls.includes(field.fieldType.type)) {
  //       formInfo.options = field.dataSet.dataItems.map((item) => {
  //         return {value: item.id, label: item.name, weight: item.weight};
  //       });
  //     }
  //     formInfos.push(formInfo);
  //   });
  //   return formInfos.sort((a, b) => b.weight - a.weight);
  // }
}

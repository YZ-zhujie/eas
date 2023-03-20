import {Component, OnInit} from '@angular/core';
import {FormInfo} from '../../../entity/form-info';
import {TeacherService} from '../../../service/teacher.service';
import {MockApplyType} from '../../../assets/mock-form-data';

@Component({
  selector: 'app-software-hardware-teacher-add',
  templateUrl: './teacher-add.component.html',
  styleUrls: ['./teacher-add.component.css']
})
export class TeacherAddComponent implements OnInit {

  forms: FormInfo<any>[] = [];

  constructor(private teacherService: TeacherService) { }

  ngOnInit(): void {
    // this.forms = this.getForms();
    this.forms = this.convertToFormInfos();
  }


  convertToFormInfos(): FormInfo<any>[] {
    const applyType = MockApplyType;
    const formInfos: FormInfo<any>[] = [];
    applyType.fields.forEach(field => {
      const formInfo = new FormInfo({
        key: field.key,
        label: field.label,
        weight: field.weight,
        controlType: field.fieldType.type,
      });
      if (['radio', 'dropdown'].includes(field.fieldType.type)) {
        formInfo.options = field.dataSet.dataItems.map((item) => {
          return {value: item.id, label: item.name, weight: item.weight};
        });
      }
      formInfos.push(formInfo);
    });
    return formInfos.sort((a, b) => b.weight - a.weight);
  }
}

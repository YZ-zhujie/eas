import { Component, OnInit } from '@angular/core';
import {FormInfo} from '../../../entity/form-info';

@Component({
  selector: 'app-edit',
  templateUrl: './teacher-edit.component.html',
  styleUrls: ['./teacher-edit.component.css']
})
export class TeacherEditComponent implements OnInit {
  teacherId: number | undefined;

  forms: FormInfo<any>[] = [];

  constructor() { }

  ngOnInit(): void {
    this.forms = this.getForms();
  }

  getForms(): FormInfo<any>[] {
    const forms: FormInfo<any>[] = [
      new FormInfo({
        key: 'name',
        label: '姓名',
        value: '张三',
        weight: 1,
        controlType: 'textbox',
        type: 'text',
      }),
      new FormInfo({
        key: 'jobNumber',
        label: '工号',
        value: '0621211001',
        weight: 2,
        controlType: 'textbox',
        type: 'number',
      }),
      new FormInfo({
        key: 'phone',
        label: '手机号',
        value: '13900000000',
        weight: 3,
        controlType: 'textbox',
        type: 'number',
      }),
      new FormInfo({
        key: 'sex',
        label: '性别',
        weight: 4,
        controlType: 'radio',
        value: '1',
        options: [
          {value: '1', label: '男', weight: 2},
          {value: '0', label: '女', weight: 1}
        ]
      })
    ];
    return forms.sort((a, b) => a.weight - b.weight);
  }
}

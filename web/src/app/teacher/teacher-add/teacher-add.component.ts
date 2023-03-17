import {Component, OnInit} from '@angular/core';
import {FormInfo} from '../../../entity/form-info';

@Component({
  selector: 'app-software-hardware-teacher-add',
  templateUrl: './teacher-add.component.html',
  styleUrls: ['./teacher-add.component.css']
})
export class TeacherAddComponent implements OnInit {

  forms: FormInfo[] = [];

  constructor() { }

  ngOnInit(): void {
    this.forms = this.getForms();
  }

  getForms(): FormInfo[] {
    const forms: FormInfo[] = [
      new FormInfo({
        key: 'name',
        label: '姓名',
        order: 1,
        controlType: 'textbox',
        type: 'text',
      }),
      new FormInfo({
        key: 'jobNumber',
        label: '工号',
        order: 2,
        controlType: 'textbox',
        type: 'number',
      }),
      new FormInfo({
        key: 'phone',
        label: '手机号',
        order: 3,
        controlType: 'textbox',
        type: 'number',
      }),
      new FormInfo({
        key: 'sex',
        label: '性别',
        order: 4,
        controlType: 'radio',
        options: [
          {value: '1', label: '男'},
          {value: '0', label: '女'}
        ]
      })
    ];
    return forms.sort((a, b) => a.order - b.order);
  }

}

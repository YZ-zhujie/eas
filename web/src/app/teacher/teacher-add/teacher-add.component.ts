import {Component, OnInit} from '@angular/core';
import {FormInfo} from '../../../entity/form-info';
import {TeacherService} from '../../../service/teacher.service';
import {Teacher} from '../../../entity/Teacher';

@Component({
  selector: 'app-software-hardware-teacher-schedule-add',
  templateUrl: './teacher-add.component.html',
  styleUrls: ['./teacher-add.component.css']
})
export class TeacherAddComponent implements OnInit {

  forms: FormInfo<any>[] = [];

  constructor(private teacherService: TeacherService) { }

  ngOnInit(): void {
    // this.forms = this.getForms();
    this.forms = this.teacherService.convertToFormInfos({
      name: '用户',
      username: 'zhangsan',
      email: 'zhangsan@yunzhi.club',
      jobNumber: '0621211001'
    } as Teacher);
  }

  getForms(): FormInfo<any>[] {
    const forms: FormInfo<any>[] = [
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

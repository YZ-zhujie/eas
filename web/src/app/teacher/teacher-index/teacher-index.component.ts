import {Component, OnInit} from '@angular/core';
import {TeacherService} from '../../../service/teacher.service';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {Teacher} from '../../../entity/Teacher';

@Component({
  selector: 'app-software-hardware-teacher-index',
  templateUrl: './teacher-index.component.html',
  styleUrls: ['./teacher-index.component.css']
})
export class TeacherIndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();
  page = new Page<Teacher>();
  constructor(private teacherService: TeacherService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangPage(page: number): void {
    this.param.page = page;
    this.load();
  }

  onChangSize(size: number): void {
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.teacherService.page(this.param)
      .subscribe(teachers => {
        this.page = teachers;
      });
  }

  /**
   * 查询
   */
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }
}

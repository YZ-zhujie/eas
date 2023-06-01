import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {Department} from '../../../entity/department';
import {UntypedFormControl} from '@angular/forms';
import {DepartmentService} from '../../../service/department.service';
/**
 * 组织（部门）index
 */
@Component({
  selector: 'app-department-index',
  templateUrl: './department-index.component.html',
  styleUrls: ['./department-index.component.css']
})
export class DepartmentIndexComponent implements OnInit {
  param = {
    name: '',
    page: 0,
    size: environment.size
  };
  page = new Page<Department>();
  name = new UntypedFormControl();
  constructor(private departmentService: DepartmentService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangeSize(size: number): void{
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.departmentService.page(this.param).subscribe( page => {
      this.page = page;
    });
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }

  onQuery(): void{
    this.param.name = this.name.value;
    this.load();
  }
}

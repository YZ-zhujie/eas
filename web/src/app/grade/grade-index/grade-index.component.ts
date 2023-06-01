import { Component, OnInit } from '@angular/core';
import {Grade} from '../../../entity/grade';
import {GradeService} from '../../../service/grade.service';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
/**
 * 年级列表index
 */
@Component({
  selector: 'app-grade-index',
  templateUrl: './grade-index.component.html',
  styleUrls: ['./grade-index.component.css']
})
export class GradeIndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();
  page = new Page<Grade>();

  constructor(private gradeService: GradeService) { }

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
    this.gradeService.page(this.param)
      .subscribe(colleges => {
        this.page = colleges;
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

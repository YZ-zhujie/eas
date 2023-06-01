import { Component, OnInit } from '@angular/core';
import {CollegeService} from '../../../service/college.service';
import {College} from '../../../entity/college';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {UntypedFormControl} from '@angular/forms';

/**
 * 学院管理
 */
@Component({
  selector: 'app-college-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();
  page = new Page<College>();

  constructor(private collegeService: CollegeService) {

  }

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
    this.collegeService.page(this.param)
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

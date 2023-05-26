import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {FormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {ClazzService} from '../../../service/clazz.service';
import {Clazz} from '../../../entity/clazz';

/**
 * 班级实体
 */
@Component({
  selector: 'app-clazz-index',
  templateUrl: './clazz-index.component.html',
  styleUrls: ['./clazz-index.component.css']
})
export class ClazzIndexComponent implements OnInit {

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new FormControl();
  page = new Page<Clazz>();

  constructor(private clazzService: ClazzService) {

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
    this.clazzService.page(this.param)
      .subscribe(clazzs => {
        this.page = clazzs;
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

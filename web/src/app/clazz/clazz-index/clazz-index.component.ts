import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {UntypedFormControl} from '@angular/forms';
import {MajorService} from '../../../service/major.service';
import {Clazz} from '../../../entity/clazz';
import {ClazzService} from '../../../service/clazz.service';

/**
 * 班级index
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

  page = new Page<Clazz>();
  name = new UntypedFormControl();

  constructor(private clazzService: ClazzService) {

  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.clazzService.page(this.param)
      .subscribe(clazz => {
        this.page = clazz;
      });
  }

  onChangPage(page: number): void {
    this.param.page = page;
    this.load();
  }

  onChangSize(size: number): void {
    this.param.size = size;
    this.load();
  }

  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }
}

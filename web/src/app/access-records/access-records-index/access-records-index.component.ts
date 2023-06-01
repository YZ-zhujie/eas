import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {AccessRecords} from '../../../entity/access-records';
import {AccessRecordsService} from '../../../service/access-records.service';

/**
 * 访问记录index
 */
@Component({
  selector: 'app-access-records-index',
  templateUrl: './access-records-index.component.html',
  styleUrls: ['./access-records-index.component.css']
})
export class AccessRecordsIndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();
  page = new Page<AccessRecords>();

  constructor(private accessRecordsService: AccessRecordsService) { }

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
    this.accessRecordsService.page(this.param)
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

import { Component, OnInit } from '@angular/core';
<<<<<<< Updated upstream
import {environment} from '../../../environments/environment';
import {FormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {AccessRecords} from '../../../entity/access-records';
import {AccessRecordsService} from '../../../service/access-records.service';

=======
import {AccessRecordsService} from '../../../service/access-records.service';
import {environment} from '../../../environments/environment';
import {AccessRecords} from '../../../entity/access-records';
import {Page} from '@yunzhi/ng-common';
import {FormControl} from '@angular/forms';
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream

  name = new FormControl();
  page = new Page<AccessRecords>();

  constructor(private accessRecordsService: AccessRecordsService) { }
=======

  page = new Page<AccessRecords>();
  name = new FormControl();

  constructor(private accessRecordsService: AccessRecordsService) {

  }
>>>>>>> Stashed changes

  ngOnInit(): void {
    this.load();
  }

<<<<<<< Updated upstream
=======
  load(): void {
    this.accessRecordsService.page(this.param)
      .subscribe(colleges => {
        this.page = colleges;
      });
  }

>>>>>>> Stashed changes
  onChangPage(page: number): void {
    this.param.page = page;
    this.load();
  }

  onChangSize(size: number): void {
    this.param.size = size;
    this.load();
  }

<<<<<<< Updated upstream
  load(): void {
    this.accessRecordsService.page(this.param)
      .subscribe(colleges => {
        this.page = colleges;
      });
  }

  /**
   * 查询
   */
=======
>>>>>>> Stashed changes
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }

}

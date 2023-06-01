import { Component, OnInit } from '@angular/core';
import {MajorService} from '../../../service/major.service';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {Major} from '../../../entity/major';
import {UntypedFormControl} from '@angular/forms';

/**
 * 系（专业）index
 */
@Component({
  selector: 'app-major-index',
  templateUrl: './major-index.component.html',
  styleUrls: ['./major-index.component.css']
})
export class MajorIndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  page = new Page<Major>();
  name = new UntypedFormControl();

  constructor(private majorService: MajorService) {

  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.majorService.page(this.param)
      .subscribe(colleges => {
        this.page = colleges;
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

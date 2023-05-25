import { Component, OnInit } from '@angular/core';
import {DepartmentalPositionService} from '../../../service/departmental-position.service';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {DepartmentalPosition} from '../../../entity/departmental-position';
import {FormControl} from '@angular/forms';
/**
 * 部门岗位index
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };
  name = new FormControl();
  page = new Page<DepartmentalPosition>();
  constructor(private departmentalPositionService: DepartmentalPositionService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }

  load(): void {
    this.departmentalPositionService.page(this.param).subscribe(page => {
      this.page = page;
      console.log(this.page);
    }, error => {
      console.log('错误');
    });
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.load();
  }
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }

}

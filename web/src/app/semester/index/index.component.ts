import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {UntypedFormControl} from '@angular/forms';
import {Semester} from '../../../entity/semester';
import {SemesterService} from '../../../service/semester.service';

/**
 * 学期index
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {

  param = {
    name: '',
    page: 0,
    size: environment.size
  };
  page = new Page<Semester>();
  name = new UntypedFormControl();
  constructor(private semesterService: SemesterService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangeSize(size: number): void{
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.semesterService.page(this.param).subscribe( semester => {
      this.page = semester;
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

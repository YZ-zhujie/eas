import { Component, OnInit } from '@angular/core';
import {ScheduleLessonsService} from '../../../service/schedule-lessons.service';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {Semester} from '../../../entity/semester';
import {UntypedFormControl} from '@angular/forms';
import {ScheduleLessons} from '../../../entity/schedule-lessons';

/*
*排课列表
 */
@Component({
  selector: 'app-schedule-index',
  templateUrl: './schedule-index.component.html',
  styleUrls: ['./schedule-index.component.css']
})
export class ScheduleIndexComponent implements OnInit {
  param = {
    name: '',
    page: 0,
    size: environment.size
  };
  page = new Page<ScheduleLessons>();
  name = new UntypedFormControl();

  constructor(private scheduleLessonsService: ScheduleLessonsService) {

  }

  ngOnInit(): void {
    this.load();
  }

  onChangeSize(size: number): void{
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.scheduleLessonsService.page(this.param).subscribe( scheduleLessons => {
      this.page = scheduleLessons;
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

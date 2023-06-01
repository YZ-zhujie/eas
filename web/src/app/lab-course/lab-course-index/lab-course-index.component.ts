import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {LabCourse} from '../../../entity/lab-course';
import {LabCourseService} from '../../../service/lab-course.service';
/**
 * 实验课程列表index
 */
@Component({
  selector: 'app-lab-course-index',
  templateUrl: './lab-course-index.component.html',
  styleUrls: ['./lab-course-index.component.css']
})
export class LabCourseIndexComponent implements OnInit {

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();
  page = new Page<LabCourse>();

  constructor(private labCourseService: LabCourseService) { }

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
    this.labCourseService.page(this.param)
      .subscribe(labCourses  => {
        this.page = labCourses;
      }, );
  }

  /**
   * 查询
   */
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }


}

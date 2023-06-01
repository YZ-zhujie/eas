import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {UntypedFormControl} from '@angular/forms';
import {LabProject} from '../../../entity/lab-project';
import {LabProjectService} from '../../../service/lab-project.service';

/**
 * 实验项目index
 */
@Component({
  selector: 'app-lab-project-index',
  templateUrl: './lab-project-index.component.html',
  styleUrls: ['./lab-project-index.component.css']
})
export class LabProjectIndexComponent implements OnInit {

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  page = new Page<LabProject>();
  name = new UntypedFormControl();

  constructor(private labProjectService: LabProjectService) {

  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.labProjectService.page(this.param)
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

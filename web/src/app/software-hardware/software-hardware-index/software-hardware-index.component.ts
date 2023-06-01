import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {SoftwareHardware} from '../../../entity/software-hardware';
import {SoftwareHardwareService} from '../../../service/software-hardware.service';
import {UntypedFormControl} from '@angular/forms';

@Component({
  selector: 'app-software-hardware-teacher-index',
  templateUrl: './software-hardware-index.component.html',
  styleUrls: ['./software-hardware-index.component.css']
})
export class SoftwareHardwareIndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };
  name = new UntypedFormControl();
  page = new Page<SoftwareHardware>();
  constructor(private softwareHardwareService: SoftwareHardwareService) { }

  ngOnInit(): void {
    this.load();
  }
  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }
  load(): void {
    this.softwareHardwareService.page(this.param).subscribe( software => {
      this.page = software;
      console.log(this.page);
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

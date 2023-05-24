import { Component, OnInit } from '@angular/core';
import {OrganizationService} from '../../../service/organization.service';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {Organization} from '../../../entity/organization';
import {FormControl} from '@angular/forms';
/**
 * 组织（部门）index
 */
@Component({
  selector: 'app-organization-index',
  templateUrl: './organization-index.component.html',
  styleUrls: ['./organization-index.component.css']
})
export class OrganizationIndexComponent implements OnInit {
  param = {
    name: '',
    page: 0,
    size: environment.size
  };
  page = new Page<Organization>();
  name = new FormControl();
  constructor(private organizationService: OrganizationService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangeSize(size: number): void{
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.organizationService.page(this.param).subscribe( page => {
      this.page = page;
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

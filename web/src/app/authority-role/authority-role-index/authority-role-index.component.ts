import {Component, OnInit} from '@angular/core';
import {AuthorityRole} from '../../../entity/Authority-role';
import {AuthorityRoleService} from '../../../service/authority-role.service';
import {Page} from '@yunzhi/ng-common';
import {environment} from '../../../environments/environment';

/**
 * 权限角色index
 */
@Component({
  selector: 'app-authority-role-index',
  templateUrl: './authority-role-index.component.html',
  styleUrls: ['./authority-role-index.component.css']
})
export class AuthorityRoleIndexComponent implements OnInit {
  param = {
    page: 0,
    size: environment.size
  };

  page = new Page<AuthorityRole>();

  constructor(private authorityRoleService: AuthorityRoleService) {
  }

  ngOnInit(): void {
    this.load();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }

  load(): void {
    this.authorityRoleService.page(this.param).subscribe(authRoles => {
      this.page = authRoles;
    });
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.load();
  }
}

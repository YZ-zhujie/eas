import { Component, OnInit } from '@angular/core';
import {AuthorityRole} from '../../../entity/Authority-role';
import {AuthorityRoleService} from '../../../service/authority-role.service';
/**
 * 权限角色index
 */
@Component({
  selector: 'app-authority-role-index',
  templateUrl: './authority-role-index.component.html',
  styleUrls: ['./authority-role-index.component.css']
})
export class AuthorityRoleIndexComponent implements OnInit {
   authRoles = [] as AuthorityRole[];

  constructor(private authorityRoleService: AuthorityRoleService) { }

  ngOnInit(): void {
    this.authorityRoleService.getAll().subscribe( authRoles => {
      this.authRoles = authRoles;
    });
  }

}

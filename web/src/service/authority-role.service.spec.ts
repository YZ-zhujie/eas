import { TestBed } from '@angular/core/testing';

import { AuthorityRoleService } from './authority-role.service';
import {AuthorityRoleIndexComponent} from '../app/authority-role/authority-role-index/authority-role-index.component';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../api/api.demo.module';
import {CommonModule} from '@angular/common';

describe('AuthorityRoleService', () => {
  let service: AuthorityRoleService;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(AuthorityRoleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

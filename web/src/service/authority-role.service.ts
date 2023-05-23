import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AuthorityRole} from '../entity/Authority-role';

/**
 * 权限角色Service
 */
@Injectable({
  providedIn: 'root'
})
export class AuthorityRoleService {

  constructor(private httpClient: HttpClient) { }
  getAll(): Observable<AuthorityRole[]> {
    return this.httpClient.get<AuthorityRole[]>('/authorityRole');
  }
}

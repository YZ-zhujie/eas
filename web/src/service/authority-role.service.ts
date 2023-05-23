import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AuthorityRole} from '../entity/Authority-role';
import {Page} from '@yunzhi/ng-common';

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

  page({
    page,
    size = 20
  }: {page: number, size?: number}): Observable<Page<AuthorityRole>> {
    const httpParams = new HttpParams()
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<AuthorityRole>>('/authorityRole/page', {params: httpParams});
  }
}

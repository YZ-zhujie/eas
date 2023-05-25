import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {Department} from '../entity/department';
import {DepartmentApi} from '../api/departmentApi';
/**
 * 组织（部门）service
 */
@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  constructor(private httpClient: HttpClient) { }
  page({
     name,
     page,
     size = 20
    }: { name: string, page: number, size?: number}): Observable<Page<Department>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<Department>>('/department/page', {params: httpParams});
  }
}

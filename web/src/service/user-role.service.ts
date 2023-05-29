import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {HttpClient, HttpParams} from '@angular/common/http';
import {UserRole} from '../entity/user-role';

/**
 * 用户角色service
 */
@Injectable({
  providedIn: 'root'
})
export class UserRoleService {

  constructor(private httpClient: HttpClient) {

  }

  page({
         name,
         page,
         size = 20
       }: { name: string, page: number, size?: number}): Observable<Page<UserRole>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<UserRole>>('/userRole/page', {params: httpParams});
  }
}

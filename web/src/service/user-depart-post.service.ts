import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {UserDepartPost} from '../entity/user-depart-post';
/**
 * 用户岗位service
 */
@Injectable({
  providedIn: 'root'
})
export class UserDepartPostService {

  constructor(private httpClient: HttpClient) {
  }
  page({
         name,
         page,
         size = 20
       }: { name: string, page: number, size?: number}): Observable<Page<UserDepartPost>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<UserDepartPost>>('/userDepartPost/page', {params: httpParams});
  }
}

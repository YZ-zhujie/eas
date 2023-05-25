import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {AccessRecords} from '../entity/access-records';

/**
 * 访问记录service
 */
@Injectable({
  providedIn: 'root'
})
export class AccessRecordsService {

  constructor(private httpClient: HttpClient) {

  }

  page({
         page,
         size = 20,
         name
       }: {name?: string, page: number, size?: number}): Observable<Page<AccessRecords>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<AccessRecords>>('/accessRecords/page', {params: httpParams});
  }
}

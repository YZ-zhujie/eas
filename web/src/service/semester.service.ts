import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {Semester} from '../entity/semester';

/**
 * 学期service
 */
@Injectable({
  providedIn: 'root'
})
export class SemesterService {

  constructor(private httpClient: HttpClient) {

  }

  page({
         name,
         page,
         size = 20
       }: {name: string, page: number, size?: number}): Observable<Page<Semester>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<Semester>>('/semester/page', {params: httpParams});
  }
}

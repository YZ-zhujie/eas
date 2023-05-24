import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Grade} from '../entity/grade';
import {Page} from '@yunzhi/ng-common';
/**
 * 年级service
 */
@Injectable({
  providedIn: 'root'
})
export class GradeService {

  constructor(private httpClient: HttpClient) { }
  getAll(): Observable<Grade[]> {
    return this.httpClient.get<Grade[]>('/grade/page');
  }

  /**
   * 模拟班级api数据
   */
  page({
         page,
         size = 20,
         name
       }: {name?: string, page: number, size?: number}): Observable<Page<Grade>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<Grade>>('/grade/page', {params: httpParams});
  }
}

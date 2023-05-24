import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {College} from '../entity/college';
import {Page} from '@yunzhi/ng-common';

@Injectable({
  providedIn: 'root'
})
export class CollegeService {

  constructor(private httpClient: HttpClient) {

  }

  /**
   * 获取模拟学院api的数据
   */
  getAll(): Observable<College[]> {
    return this.httpClient.get<College[]>('/college');
  }

  page({
    name,
    page,
    size = 20
       }:{name?: string, page: number, size?: number}): Observable<Page<College>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<College>>('/college/page', {params: httpParams});
  }
}

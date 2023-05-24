import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {Major} from '../entity/major';

/**
 * 系(专业)major
 */
@Injectable({
  providedIn: 'root'
})
export class MajorService {

  constructor(private httpClient: HttpClient) {

  }

  page({
    page,
    size = 20,
    name
       }: {name?: string, page: number, size?: number}): Observable<Page<Major>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<Major>>('/major/page', {params: httpParams});
  }
}

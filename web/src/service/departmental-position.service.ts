import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {DepartmentalPosition} from '../entity/departmental-position';
/**
 * 岗位部门service
 */
@Injectable({
  providedIn: 'root'
})
export class DepartmentalPositionService {

  constructor(private httpClient: HttpClient) { }

  page({
         page,
         size = 20,
         name
       }: {name?: string, size: number, page?: number}): Observable<Page<DepartmentalPosition>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<DepartmentalPosition>>('/departmentalPosition/page', {params: httpParams});
  }
}

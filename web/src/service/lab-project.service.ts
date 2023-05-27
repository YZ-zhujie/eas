import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {LabProject} from '../entity/lab-project';

/**
 * 实验项目service
 */
@Injectable({
  providedIn: 'root'
})
export class LabProjectService {

  constructor(private httpClient: HttpClient) {

  }

  page({
         page,
         size = 20,
         name
       }: {name?: string, page: number, size?: number}): Observable<Page<LabProject>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<LabProject>>('/labProject/page', {params: httpParams});
  }
}

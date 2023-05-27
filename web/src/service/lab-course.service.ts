import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {HttpClient, HttpParams} from '@angular/common/http';
import {LabCourse} from '../entity/lab-course';
/**
 * 实验课程service
 */
@Injectable({
  providedIn: 'root'
})
export class LabCourseService {

  constructor(private httpClient: HttpClient) { }

  page({
         page,
         size = 20,
         name
       }: {name?: string, page: number, size?: number}): Observable<Page<LabCourse>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<LabCourse>>('/labCourse/page', {params: httpParams});
  }
}

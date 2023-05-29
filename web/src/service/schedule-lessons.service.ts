import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {HttpClient, HttpParams} from '@angular/common/http';
import {ScheduleLessons} from '../entity/schedule-lessons';

@Injectable({
  providedIn: 'root'
})
export class ScheduleLessonsService {

  constructor(private httpClient: HttpClient) { }

  page({
         name,
         page,
         size = 20
       }: {name: string, page: number, size?: number}): Observable<Page<ScheduleLessons>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<ScheduleLessons>>('/scheduleLessons/page', {params: httpParams});
  }
}

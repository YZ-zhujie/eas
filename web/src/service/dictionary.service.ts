import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Dictionary} from '../entity/dictionary';
/**
 * 字典service
 */
@Injectable({
  providedIn: 'root'
})
export class DictionaryService {

  constructor(private httpClient: HttpClient) { }

  page({
         page,
         size = 20,
         name
       }: {name?: string, size: number, page?: number}): Observable<Page<Dictionary>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<Dictionary>>('/dictionary/page', {params: httpParams});
  }
}

import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Post} from '../entity/post';
import {Page} from '@yunzhi/ng-common';
import {AuthorityRole} from '../entity/Authority-role';
/**
 * 岗位service
 */
@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private httpClient: HttpClient) { }
  getAll(): Observable<Post[]> {
    return this.httpClient.get<Post[]>('/post');
  }
  page({
         page,
         size = 20
       }: {page: number, size?: number}): Observable<Page<Post>> {
    const httpParams = new HttpParams()
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<Post>>('/post/page', {params: httpParams});
  }
}

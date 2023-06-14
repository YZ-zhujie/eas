import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {delay, Observable, of, Subscriber} from 'rxjs';
import {College} from '../entity/college';
import {Page} from '@yunzhi/ng-common';
import {Store} from '@tethys/store';


/**
 * 学院service
 */
@Injectable({
  providedIn: 'root'
})
export class CollegeService {
  private subscriber: Subscriber<Page<College>>;
  private pageData: Page<College>;
  private httpParams: HttpParams;

  constructor(private httpClient: HttpClient) {

  }

  /**
   * 获取模拟学院api的数据
   */
  page({
    name,
    page,
    size = 20
       }: {name?: string, page: number, size?: number}): Observable<Page<College>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());

    this.httpParams = httpParams;
    return new Observable<Page<College>>(subscriber => {
      this.subscriber = subscriber;
      this.httpClient.get<Page<College>>('/college/page', {params: httpParams})
        .subscribe(data =>{
          this.pageData = data;
          this.subscriber.next(data);
        });
    });
  }

  add(param: {name: String}): Observable<College> {
    const result = {id: 123, name: param.name, department:{name: 'department'}};
    this.pageData.content.unshift(result as College);
    this.subscriber.next(this.pageData);
    this.httpClient.get<Page<College>>('/college/page', {params: this.httpParams})
      .pipe(delay(2000))
      .subscribe(data =>{
        this.pageData = data;
        this.subscriber.next(data);
      });
    return of(result as College);
  }
}

import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {WechatUser} from '../entity/wechat-user';
/**
 * 微信用户service
 */
@Injectable({
  providedIn: 'root'
})
export class WechatUserService {

  constructor(private httpClient: HttpClient) {
  }
  page({
         name,
         page,
         size = 20
       }: { name: string, page: number, size?: number}): Observable<Page<WechatUser>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<WechatUser>>('/wechatUser/page', {params: httpParams});
  }
}

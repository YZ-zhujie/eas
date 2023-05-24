import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Page} from '@yunzhi/ng-common';
import {SoftwareHardware} from '../entity/software-hardware';
/**
 * 软硬件service
 */
@Injectable({
  providedIn: 'root'
})
export class SoftwareHardwareService {

  constructor(private httpClient: HttpClient) { }
  page({
    name,
    page,
    size = 20
       }: {name?: string, page: number, size?: number}): Observable<Page<SoftwareHardware>> {
    const httpParams = new HttpParams().append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<SoftwareHardware>>('/softwareHardware/page', {params: httpParams});
  }
}

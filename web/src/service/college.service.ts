import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {College} from '../entity/college';

@Injectable({
  providedIn: 'root'
})
export class CollegeService {

  constructor(private httpClient: HttpClient) {

  }

  /**
   * 获取模拟学院api的数据
   */
  getAll(): Observable<College[]> {
    return this.httpClient.get<College[]>('/college');
  }
}

import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Room} from '../entity/room';

/**
 * 教室Service
 */
@Injectable({
  providedIn: 'root'
})
export class RoomService {

  constructor(private httpClient: HttpClient) {

  }

  /**
   * 获取，教室模拟API的数据
   */
  getAll(): Observable<Room[]> {
    return this.httpClient.get<Room[]>('/room');
  }
}

import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Grade} from '../entity/grade';
/**
 * 年级service
 */
@Injectable({
  providedIn: 'root'
})
export class GradeService {

  constructor(private httpClient: HttpClient) { }
  getAll(): Observable<Grade[]> {
    return this.httpClient.get<Grade[]>('/grade');
  }
}

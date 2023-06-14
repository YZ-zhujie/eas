import { Action, EntityState, EntityStore, Store } from '@tethys/store';
import { College } from '../../../entity/college';
import { Page } from '@yunzhi/ng-common';
import {HttpClient, HttpParams} from '@angular/common/http';
import { tap } from 'rxjs/operators';
import {delay, Observable} from 'rxjs';
import { Assert } from '../../../common/utils';
import { Injectable } from '@angular/core';
import * as _ from 'lodash';

/**
 * 状态管理数据
 * 若有需要管理的数据放在则放在State中
 */
interface CollageState extends Store<College> {
  pageData: Page<College>;
  httpParams: { page: number, size: number, name?: string },
  data: number
}

/**
 * Store 类: https://worktile.github.io/store/guides/basic/store
 */
@Injectable()
export class CollegeStore extends Store<CollageState> {
  baseUrl = '/college';

  constructor(private httpClient: HttpClient) {
    // 父构造函数，可以初始化State
    super({
      pageData: new Page<College>(),
      httpParams: { page: 0, size: 10, name: ''},
      data: 1234
    });
  }

  static pageData(state: CollageState): Page<College> {
    return state.pageData;
  }

  static data(state: CollageState): number {
    return state.data;
  }

  /**
   * Action: https://worktile.github.io/store/guides/basic/action
   * @Action 调用时会自动订阅返回的Observable
   * @param payload 查询参数
   */
  @Action()
  fetchCollegeList(payload: { page: number, size: number, name?: string }): Observable<Page<College>> {
    Assert.isNotNullOrUndefined(payload, 'payload不能为空');
    Assert.isNumber(payload.page, payload.size, 'page、size不能为空');
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<College>>(`${this.baseUrl}/page`, {params: payload})
      .pipe(delay(2000), tap(data => {
        const pageData = new Page<College>(data);
        // 获取state快照
        state.pageData = pageData;
        state.data = 5678;
          // 更新state
        this.next(state);
      }));
  }


  @Action()
  addCollege(payload: College): Observable<College> {
    Assert.isString(payload.name, 'name不能为空');
    // Assert.isNotNullOrUndefined(payload.department, '部门不能为空');
    return this.httpClient.post<College>(`${this.baseUrl}`, payload)
      .pipe(tap(college => {
        // 把数据添加进State中
        const state = this.snapshot;
        (state.pageData.content || []).unshift(college);
        this.next(state);
      }));
  }

  @Action()
  updateCollege(collegeId: number, payload: College): Observable<College> {
    Assert.isNumber(collegeId, 'id不能为空');
    Assert.isNotNullOrUndefined(payload, 'college不能为空');
    return this.httpClient.put<College>(`${this.baseUrl}/${collegeId}`, payload)
      .pipe(tap(data => {
        // 更新State中数据
        const state = this.snapshot;
        const collage = _.find(state.pageData.content, {id: collegeId}) as College;
        collage.name = data.name;
        collage.department = data.department;
        this.next(state);
      }));
  }

  @Action()
  deleteCollege(id: number): Observable<void> {
    Assert.isNumber(id, 'id不能为空');
    return this.httpClient.delete<void>(`${this.baseUrl}/${id}`)
      .pipe(tap(data => {
        // 删除
        this.snapshot.pageData.content = this.snapshot.pageData.content.filter((collage) => collage.id !== id);
        this.next(this.snapshot);
      }));
  }
}

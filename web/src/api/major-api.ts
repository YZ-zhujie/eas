import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Major} from '../entity/major';

/**
 * 系(专业)api
 */
export class MajorApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/major/page',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          // 先获取查询参数
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '软件';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<Major>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                collegeId: randomString('todo', 1),
                departmentId: randomString('todo', 1)
              } as Major;
            }
          );
        }
      }
    ];
  }
}

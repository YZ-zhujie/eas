import {ApiInjector} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Semester} from '../entity/semester';

/**
 * 学期indexAPI
 */
export class SemesterApi {
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/semester/page',
        method: 'GET',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const name = params.get('name') ? params.get('name') : '2022-2023(1)';
          const size = +params.get('size');
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<Semester>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                is_nowSeme: Math.round(Math.random()) ? true : false,
                startDate: Math.floor(Math.random() * Date.now())
              } as Semester;
            }
          );
        }
      }
    ];
  }
}

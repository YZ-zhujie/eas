import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString, randomNumber, randomBoolean} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Department} from '../entity/department';
/**
 * 组织（部门）api
 */

export class DepartmentApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/department/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '组织名称';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name的类型不正确');
          const types: ('clazz' | 'grade' | 'major' | 'school')[]
            = ['clazz', 'grade', 'major', 'school'];
          return generatePage<Department>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                weight: randomNumber(10),
                parent: {
                  id: randomNumber(10),
                  name: randomString(name, 3),
                  weight: randomNumber(10),
                  parent: null,
                  type: 'school'
                },
                type: types[Math.floor(Math.random() * types.length)]
              } as Department;
            });
        }
      }
    ];
  }
}

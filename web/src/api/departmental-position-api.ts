import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomBoolean, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Department} from '../entity/department';
import {Post} from '../entity/post';
import {DepartmentalPosition} from '../entity/departmental-position';
/**
 * 部门岗位mockApi
 */
export class DepartmentalPositionApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/departmentalPosition/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '组织名称';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name的类型不正确');
          return generatePage<DepartmentalPosition>(
            page, size, index => {
              return {
              id: index + 1,
              department: {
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
                  type: 'clazz'
                } as Department,
              post: {
                  id: index + 1,
                  name: randomString('教师', 3),
                  weight: randomNumber(10),
                  system: randomBoolean()
                } as Post,
              system: randomBoolean()
              } as DepartmentalPosition;
            });
        }
      }
    ];
  }
}

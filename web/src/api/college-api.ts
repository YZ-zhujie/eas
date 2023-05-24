import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomBoolean, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {College} from '../entity/college';

/**
 * 模拟学院api
 * @param organize 组织id 暂时定义的string类型，后面要改成number类型
 */
export class CollegeApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/college',
        result: [
          {
            name: '信息学院',
            organizeId: 'todo'
          },
          {
            name: '机械学院',
            organizeId: 'todo'
          }
        ]
      },
      {
        method: 'GET',
        url: '/college/page',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '信息学院';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<College>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                organizeId: randomString('todo', 1 )
              }as College
            }
          );
        }
      }
    ];
  }
}

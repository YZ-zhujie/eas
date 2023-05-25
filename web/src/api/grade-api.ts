import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Grade} from '../entity/grade';

export class GradeApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/grade',
        method: 'GET',
        result: [
          {
            name: '22级',
            date: 1662028800000
          },
          {
            name: '21级',
            date: 1630454400000
          }
        ]
      },
      {
        method: 'GET',
        url: '/grade/page',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '2021级';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<Grade>(
            page, size, index => {
              return {
                name: randomString(name, 3),
                date: Math.floor(Math.random() * Date.now())
              }as Grade;
            }
          );
        }
      }
    ];
  }
}

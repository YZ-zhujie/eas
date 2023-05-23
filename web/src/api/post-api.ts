import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString, randomNumber, randomBoolean} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Post} from '../entity/post';
/**
 * 岗位Api
 */
export class PostApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/post',
        method: 'GET',
        result: [
          {
            name: '教师',
            weight: 1,
            system: true
          },
          {
            name: '院长',
            weight: 1,
            system: true
          }
        ]
      },
      {
        url: '/post/page',
        method: 'GET',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<Post>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString('教师', 3),
                weight: randomNumber(10),
                system: randomBoolean()
              } as Post;
            });
          }
        }
    ];
  }
}

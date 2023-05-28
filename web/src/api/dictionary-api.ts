import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Dictionary} from '../entity/dictionary';

export class DictionaryApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/dictionary/page',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : 'systemName';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<Dictionary>(
            page, size, index => {
              return {
                id: index + 1,
                item: randomString(name, 3),
                value: randomString('', 3) + '管理',
                description: randomString('显示在界面的', 3)
              } as Dictionary;
            }
          );
        }
      }
    ];
  }
}

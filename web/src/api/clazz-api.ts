import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Clazz} from '../entity/clazz';
import {Grade} from '../entity/grade';
import {Major} from '../entity/major';
import {Department} from '../entity/department';

/**
 * 班级API
 */
export class ClazzApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/clazz/page',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '软件';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<Clazz>(
            page, size, index => {
              return {
                id: index + 1,
                people: randomNumber(10) * 10,
                name: randomString(name, 3),
                grade: {
                  name: randomString('2021级', 2)
                } as Grade,
                major: {
                  name: randomString('计算机系', 2)
                } as Major,
                department: {
                  name: randomString('研究部', 2)
                } as Department
              } as Clazz;
            }
          );
        }
      }
    ];
  }
}

import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Semester} from '../entity/semester';
import {ScheduleLessons} from '../entity/schedule-lessons';

export class ScheduleLessonsApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/scheduleLessons/page',
        method: 'GET',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const name = params.get('name') ? params.get('name') : '大学英语';
          const size = +params.get('size');
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<ScheduleLessons>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                semester: {
                  name: randomString('2022-2023(1)', 3)
                } as Semester
              } as ScheduleLessons;
            }
          );
        }
      }
    ];
  }
}

import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Teacher} from '../entity/Teacher';
import {LabCourse} from '../entity/lab-course';
/**
 * 实验课程MockApi
 */
export class LabCourseApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/labCourse/page',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '实验课程';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<LabCourse>(
            page, size, index => {
              return {
               id: index + 1,
                name: randomString(name, 3),
                teacher: {
                 name: randomString('教师', 3)
               } as Teacher
              } as LabCourse;
            }
          );
        }
      }
    ];
  }
}

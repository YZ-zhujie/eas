import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Student} from '../entity/student';
import {User} from '../entity/user';
import {Clazz} from '../entity/clazz';
/**
 * 学生mockApi
 */
export class StudentApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/student/page',
        method: 'GET',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '用户';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<Student>(
            page, size, index => {
              return {
                id: index + 1,
                sno: Array.from({length: 6}, () =>
                  Math.floor(Math.random() * 10)).join(''),
                phone: '139' + Array.from({length: 8},
                  () => Math.floor(Math.random() * 10)).join(''),
                user: {
                  name: randomString(name, 3)
                } as User,
                clazz: {
                  name: randomString('班级', 3)
                } as Clazz
              } as Student;
            }
          );
        }
      }
    ];
  }
}

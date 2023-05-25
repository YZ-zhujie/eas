import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage, } from '@yunzhi/ng-common';
import {Teacher} from '../entity/Teacher';
import {Role} from '../entity/Role';
import {User} from '../entity/user';

export class TeacherApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/teacher/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '教师名称';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name的类型不正确');
          return generatePage<Teacher>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                jobNumber: randomString('', 6),
                user: {
                  id: index + 1,
                  name: randomString('用户', 3),
                  username: randomString('', 3),
                  password: randomString('', 6),
                  email: randomString('email', 6),
                  roles: [
                    {
                      id: index + 1,
                      name: randomString('roles', 3),
                      value: randomString('value', 3),
                    }
                  ] as Array<Role>
                } as User
              } as Teacher;
            });
        }
      }
    ];
  }
}

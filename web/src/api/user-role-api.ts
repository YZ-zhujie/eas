import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {User} from '../entity/user';
import {Role} from '../entity/Role';
import {UserRole} from '../entity/user-role';

/**
 * 用户角色API
 */
export class UserRoleApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/userRole/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '用户名';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name的类型不正确');
          return generatePage<UserRole>(
            page, size, index => {
              return {
                user: {
                  name: randomString(name, 3)
                } as User,
                role: {
                  name: randomString('用户', 1)
                } as Role
              } as UserRole;
            }
          );
        }
      }
    ];
  }
}

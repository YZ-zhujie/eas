import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomBoolean, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {DepartmentalPosition} from '../entity/departmental-position';
import {Department} from '../entity/department';
import {Post} from '../entity/post';
import {UserDepartPost} from '../entity/user-depart-post';
import {User} from '../entity/user';
/**
 * 用户岗位部门Api
 */
export class UserDepartPostApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/userDepartPost/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '用户名';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name的类型不正确');
          return generatePage<UserDepartPost>(
            page, size, index => {
              return {
                id: index + 1,
                departmentalPosition: {
                  id: index + 1,
                  department: {
                  } as Department,
                  post: {
                    name: randomString('岗位', 3),
                  } as Post,
                } as DepartmentalPosition,
                user: {
                  name: randomString(name, 3),
                } as User
              } as UserDepartPost;
            });
        }
      }
    ];
  }
}

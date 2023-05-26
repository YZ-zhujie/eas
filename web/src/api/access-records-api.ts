import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {AccessRecords} from '../entity/access-records';
import {User} from '../entity/user';
import {Role} from '../entity/Role';

/**
 * 访问记录API
 */
export class AccessRecordsApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [{
      method: 'GET',
      url: '/accessRecords/page',
      result: (urlMatches: Array<string>, options: RequestOptions) => {
        const params = options.params as HttpParams;
        const page = +params.get('page');
        const size = +params.get('size');
        const name = params.get('name') ? params.get('name') : '张三';
        Assert.isInteger(page, 'page类型不正确');
        Assert.isInteger(size, 'size类型不正确');
        Assert.isString(name, 'name类型不正确');
        return generatePage<AccessRecords>(
          page, size, index => {
            return {
              id: index + 1,
              ipAddress: randomString('127.0.0.1.', 3),
              user: {
                id: index + 1,
                name: randomString('用户', 3),
                username: '',
                password: '',
                email: '',
                roles: [
                  {}
                ] as Array<Role>
              } as User,
              url: randomString('www.yunzhi.com.', 3),
              date: Date.now() + Math.floor(Math.random() * 10000),
              method: randomString('GET', 1)
            } as AccessRecords;
          }
        );
      }
    }];
  }
}

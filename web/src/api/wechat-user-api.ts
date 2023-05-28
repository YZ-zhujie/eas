import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {User} from '../entity/user';
import {WechatUser} from '../entity/wechat-user';
/**
 * 微信用户mockApi
 */
export class WechatUserApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/wechatUser/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '用户名';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name的类型不正确');
          return generatePage<WechatUser>(
            page, size, index => {
              return {
                id: index + 1,
                openId: randomString('', 4),
                app_id: Array.from({length: 6}, () => Math.floor(randomNumber(10))).join(''),
                user: {
                  name: randomString(name, 3)
                } as User
              } as WechatUser;
            });
        }
      }
    ];
  }
}

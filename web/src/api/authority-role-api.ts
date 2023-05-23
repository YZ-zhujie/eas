import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {generatePage} from '@yunzhi/ng-common';
import {HttpParams} from '@angular/common/http';
import {Assert, randomString} from '@yunzhi/utils';
import {AuthorityRole} from '../entity/Authority-role';
/**
 * 权限角色api
 */
export class AuthorityRoleApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/authorityRole',
        method: 'GET',
        result: [
          {
            name: '管理员',
            description: '全局管理权限'
          },
          {
            name: '普通用户',
            description: '基本操作权限'
          }
        ]
      },
      {
        url: '/authorityRole/page',
        method: 'GET',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          // 先获取查询参数
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');

          // 根据获取到的查询参数，生成模拟返回的page数据
          return generatePage<AuthorityRole>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString('名称', 3),
                description: randomString('权限', 5),
              } as AuthorityRole;
            });
        }
      }];
  }
}

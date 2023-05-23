import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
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
      }
    ];
  }
}

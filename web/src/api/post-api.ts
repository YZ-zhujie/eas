import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
/**
 * 岗位Api
 */
export class PostApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/post',
        method: 'GET',
        result: [
          {
            name: '教师',
            weight: 1,
            system: true
          },
          {
            name: '院长',
            weight: 1,
            system: true
          }
        ]
      }
    ];
  }
}

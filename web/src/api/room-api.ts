import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';

/**
 * 教室模拟API
 */
export class RoomApi implements MockApiInterface{

  getInjectors(): ApiInjector[] {
    return [{
      url: '/room',
      method: 'GET',
      result: [
        {
          name: '教室一',
          people: 100,
        },
        {
          name: '教室二',
          people: 200,
        }
      ]
    }];
  }
}

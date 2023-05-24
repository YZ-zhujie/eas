import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';

/**
 * 模拟学院api
 * @param organize 组织id 暂时定义的string类型，后面要改成number类型
 */
export class CollegeApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/college',
        result: [
          {
            name: '信息学院',
            organizeId: 'todo'
          },
          {
            name: '机械学院',
            organizeId: 'todo'
          }
        ]
      }
    ];
  }
}

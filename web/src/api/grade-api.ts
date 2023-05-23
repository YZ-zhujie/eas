import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';

export class GradeApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/grade',
        method: 'GET',
        result: [
          {
            name: '22级',
            date: 1662028800000
          },
          {
            name: '21级',
            date: 1630454400000
          }
        ]
      }
    ];
  }
}

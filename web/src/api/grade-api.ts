import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {Pipe} from '@angular/core';

export class GradeApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/grade',
        method: 'GET',
        result: [
          {
            name: '22级',
            date: new Date('2022-09-01')
          },
          {
            name: '21级',
            date: new Date('2021-09-01')
          }
        ]
      }
    ];
  }
}

import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert,  randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {SoftwareHardware} from '../entity/software-hardware';

export class SoftwareHardwareApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/softwareHardware/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const name = params.get('name') ? params.get('name') : '名称';
          const size = +params.get('size');
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<SoftwareHardware>(
          page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                platform: randomString('win', 2),
                version: randomString('v', 3),
                remarks: ''
              } as SoftwareHardware;
            });
        }
      }
    ];
  }
}

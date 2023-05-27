import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {HttpParams} from '@angular/common/http';
import {Assert, randomNumber, randomString} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {LabProject} from '../entity/lab-project';
import {LabCourse} from '../entity/lab-course';

/**
 * 实验项目API
 */
export class LabProjectApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/labProject/page',
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '实验项目';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          return generatePage<LabProject>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                hours: randomNumber(10) * 10,
                weights: randomString('必修', 3),
                labCourse: {
                  name: randomString('实验课程', 3)
                } as LabCourse,
                groupPeople: randomNumber(10)
              } as LabProject;
            }
          );
        }
      }
    ];
  }
}

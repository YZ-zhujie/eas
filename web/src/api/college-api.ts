import { ApiInjector, MockApiInterface } from '@yunzhi/ng-mock-api';
import { RequestOptions } from '@yunzhi/ng-mock-api/lib/mock-api.types';
import { HttpParams } from '@angular/common/http';
import { Assert, randomBoolean, randomNumber, randomString } from '@yunzhi/utils';
import { generatePage } from '@yunzhi/ng-common';
import { College } from '../entity/college';
import { Department } from '../entity/department';

/**
 * 模拟学院api
 * @param department 部门id 暂时定义的any类型，后面要改成部门类型，
 */
export class CollegeApi implements MockApiInterface {
  baseUrl = '/college';

  getDepartment(name = '信息学院'): Department {
    return {
      id: randomNumber(),
      name: randomString('部门', 3),
      weight: randomNumber(10),
      parent: {
        id: randomNumber(10),
        name: randomString(name, 3),
        weight: randomNumber(10),
        parent: null,
        type: 'school'
      },
      type: 'clazz'
    } as Department;
  }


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
      },
      {
        method: 'GET',
        url: `${this.baseUrl}/page`,
        result: (urlMatches: Array<string>, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '信息学院';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name类型不正确');
          const data =  generatePage<College>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                department: this.getDepartment(name)
              } as College;
            }
          );
          return data;
        }
      },
      {
        method: 'POST',
        description: 'save: 保存实体',
        url: `${this.baseUrl}`,
        result: (urlMatches: any, options: { body: College; }) => {
          let body = {} as College;

          if (options) {
            body = options.body;
          }
          // 断言传入的数据不为空
          Assert.isString(body.name, 'name must be set');
          Assert.isNumber(body.department, 'department must be set');
          // 构造返回数据
          return {
            id: randomNumber(),
            name: body.name,
            department: this.getDepartment()
          } as College;
        }
      }, {
        method: 'PUT',
        description: '修改collage',
        url: `${this.baseUrl}/(\\d+)`,
        result: (urlMatches: (string)[], option: { body: College }) => {
          let body: College;
          let collegeId;

          if (urlMatches) {
            collegeId = +urlMatches[1];
          }
          if (option) {
            body = option.body;
          }

          console.log(body);
          Assert.isNumber(collegeId, 'id must be set');
          Assert.isString(body.name, 'name must be set');
          Assert.isNotNullOrUndefined(body.department, 'department must be set');

          return {
            id: collegeId,
            name: body.name,
            department: body.department
          } as College;
        }
      }, {
        method: 'DELETE',
        description: 'delete 删除',
        url: `${this.baseUrl}/(\\d+)`
      }
    ];
  }
}

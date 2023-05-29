import {ApiInjector, MockApiInterface, randomNumber, randomString} from '@yunzhi/ng-mock-api';
import {HttpErrorResponse, HttpHeaders, HttpParams} from '@angular/common/http';
import {User} from '../entity/user';
import {Observable} from 'rxjs';
import {USER_ROLE} from '../entity/enum/user-role';
import {Role} from '../entity/Role';
import {RequestOptions} from '@yunzhi/ng-mock-api/lib/mock-api.types';
import {Assert} from '@yunzhi/utils';
import {generatePage} from '@yunzhi/ng-common';
import {Teacher} from '../entity/Teacher';

export class UserApi implements MockApiInterface {

  protected baseUrl = 'user';
  private sessionKey = 'currentLoginUser';

  /**
   * 清除当前登录用户
   */
  private clearCurrentLoginUser(): void {
    localStorage.removeItem(this.sessionKey);
  }

  /**
   * 获取当前登录用户
   */
  private getCurrentLoginUser(): User | null {
    const userJsonString = localStorage.getItem(this.sessionKey);
    if (userJsonString === null) {
      return null;
    }
    return JSON.parse(userJsonString);
  }

  getInjectors(): ApiInjector[] {
    return [
      {
        url: this.baseUrl + '/login',
        method: 'GET',
        description: '登录',
        result: (urlMatches: any, options: {headers: HttpHeaders; }) => {
          const auth = options.headers.get('Authorization');
          if (auth === null) {
            throw Error('auth is null, please check header Authorization');
          }
          const auths = atob(auth.substr(6)).split(':');

          const username = auths[0];
          const password = auths[1];

          if (password === 'yunzhi') {
            const user = {
              id: randomNumber(),
              name: randomString('name'),
              email: randomString('yunzhi@'),
            } as User;

            if (username === '13900000000') {
              // user.identity = RoleType.manager.value;
              const role = {
                id: USER_ROLE.admin.value
              } as Role;
              user.roles = [role];
            }

            if (username === '13900001111') {
              const role = {
                id: USER_ROLE.teacher.value
              } as Role;
              user.roles = [role];
            }

            if (username === '13900002222') {
              const role = {
                id: USER_ROLE.student.value
              } as Role;
              user.roles = [role];
            }

            // 设置user基本信息
            user.name = randomString('姓名');
            user.username = randomNumber().toString();
            this.setCurrentLoginUser(user);
            return user;
          } else {
            return new Observable<HttpErrorResponse>(subscriber => {
              subscriber.error(new HttpErrorResponse({status: 401}));
              subscriber.complete();
            });
          }
        }
      },
      {
        method: 'GET',
        url: this.baseUrl + '/currentLoginUser',
        description: '获取当前登录用户',
        result: () => {
          return this.getCurrentLoginUser();
        }
      },
      {
        method: 'GET',
        url: `${this.baseUrl}/logout`,
        description: '注销',
        result: () => {
          if (this.getCurrentLoginUser() !== null) {
            this.clearCurrentLoginUser();
            return null;
          } else {
            return new Observable<HttpErrorResponse>(subscriber => {
              subscriber.next(new HttpErrorResponse({status: 401}));
              subscriber.complete();
            });
          }
        }
      },
      {
        url: '/user/page',
        method: 'GET',
        result: (urlMatches: string[], options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '用户';
          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          Assert.isString(name, 'name的类型不正确');
          return generatePage<User>(
            page, size, index => {
              return {
                id: index + 1,
                name: randomString(name, 3),
                password: Array.from({length: 6}, () =>
                Math.floor(Math.random() * 10)).join(''),
              } as User;
            });
        }
      },
      {
        url: '/user/me',
        method: 'GET',
        result: () => {
          {
            const types: ('教师' | '学生' )[]
              = ['教师' , '学生' ];
            return {
              name: randomString('姓名', 3),
              email: randomString('yunzhi@', 4),
              username: randomString('username', 3),
              roles: [
                {
                  name: types[Math.floor(Math.random() * types.length)]
                } as Role
              ]
            } as User;
          }
        }
      }
    ];
  }

  /**
   * 设置当前登录用户
   * @param user 用户
   */
  private setCurrentLoginUser(user: User): void {
    localStorage.setItem(this.sessionKey, JSON.stringify(user));
  }

}

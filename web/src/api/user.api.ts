import {ApiInjector, MockApiInterface, randomNumber, randomString} from '@yunzhi/ng-mock-api';
import {HttpErrorResponse, HttpHeaders} from '@angular/common/http';
import {User} from '../entity/user';
import {Observable} from 'rxjs';
import {USER_ROLE} from '../entity/enum/user-role';
import {Role} from '../entity/Role';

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
            return;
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

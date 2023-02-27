import {ApiInjector, MockApiInterface, randomNumber, randomString} from '@yunzhi/ng-mock-api';
import {HttpErrorResponse, HttpHeaders} from '@angular/common/http';
import {User} from '../entity/user';
import {Observable} from 'rxjs';
import {RoleType} from '../entity/enum/role-type';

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
      // 登录
      {
        url: this.baseUrl + '/login',
        method: 'GET',
        result: (urlMatches: any, options: {headers: HttpHeaders; }) => {
          const auth = options.headers.get('Authorization');
          const auths = atob(auth!.substr(6)).split(':');

          const username = auths[0];
          const password = auths[1];

          if (password === 'yunzhi') {
            const user = {
              id: randomNumber(),
              name: randomString('name'),
              email: randomString('yunzhi@'),
            } as User;

            if (username === '13900000000') {
              user.identity = RoleType.manager.value;
            }

            if (username === '13900001111') {
              user.identity = RoleType.teacher.value;
            }

            if (username === '13900002222') {
              user.identity = RoleType.student.value;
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
      // 获取当前登录用户
      {
        method: 'GET',
        url: this.baseUrl + '/currentLoginUser',
        result: () => {
          return this.getCurrentLoginUser();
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

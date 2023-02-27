import {ApiInjector, MockApiInterface, randomNumber, randomString} from '@yunzhi/ng-mock-api';
import {HttpErrorResponse, HttpHeaders} from '@angular/common/http';
import {User} from '../entity/user';
import {Observable} from 'rxjs';
import {RoleType} from '../entity/enum/role-type';

export class UserApi implements MockApiInterface {

  // public static currentLoginUser = {
  //   id: randomNumber(12345),
  //   name: randomString('name'),
  //   username: randomString('username'),
  //   email: randomString('yunzhi@'),
  //   identity: RoleType.manager.value,
  // } as User;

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

          const user = {
            id: 1,
            username: '18526443168',
            name: randomString('name'),
            email: randomString('yunzhi@'),
            identity: RoleType.manager.value,
          } as User;
          this.setCurrentLoginUser(user);
          return user;

          //   if (password === 'yunzhi') {
          //     let user: User;
          //     user = new User({
          //       id: randomNumber(),
          //       username
          //     });
          //     user.roles = [new Role({id: USER_ROLE.student.value})];
          //
          //     if (username === '13900000000') {
          //       user.roles = [
          //         new Role({id: USER_ROLE.admin.value}),
          //         new Role({id: USER_ROLE.teacher.value})];
          //     }
          //
          //     if (username === '13911111111') {
          //       user.roles = [
          //         new Role({id: USER_ROLE.manager.value}),
          //         new Role({id: USER_ROLE.teacher.value})];
          //     }
          //
          //     if (username === '13922222222') {
          //       user.roles = [new Role({id: USER_ROLE.teacher.value})];
          //     }
          //     // 设置user基本信息
          //     user.name = randomString('姓名');
          //     user.num = randomNumber().toString();
          //     this.setCurrentLoginUser(user);
          //     return user;
          //   } else {
          //     return new Observable<HttpErrorResponse>(subscriber => {
          //       subscriber.error(new HttpErrorResponse({status: 401}));
          //       subscriber.complete();
          //     });
          //   }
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

  // /**
  //  * 设置当前登录用户
  //  * @param user 用户
  //  */
  // private setCurrentLoginUser(user: User): void {
  //   localStorage.setItem(this.sessionKey, JSON.stringify(user));
  // }
  //
  // /**
  //  * 获取当前登录用户
  //  */
  // getCurrentLoginUser(): User {
  //   return UserApi.currentLoginUser;
  // }
  //
  // getInjectors(): ApiInjector[] {
  //   return [
  //     {
  //       url: this.baseUrl + '/login',
  //       method: 'GET',
  //       description: '登录',
  //       result: (urlMatches: any, options: { headers: HttpHeaders; }) => {
  //         const auth = options.headers.get('Authorization');
  //         if (auth === null) {
  //           const xAuthToken = options.headers.get('x-auth-token');
  //           if (xAuthToken === null) {
  //             return new Observable<HttpErrorResponse>(subscriber => {
  //               subscriber.error(new HttpErrorResponse({status: 401}));
  //               subscriber.complete();
  //             });
  //           } else {
  //             return {};
  //           }
  //         } else {
  //           const auths = atob(auth!.substring(6)).split(':');
  //
  //           const username = auths[0];
  //           const password = auths[1];
  //           // 设定为用户名不为null 密码为yunzhi 可登录
  //           if (username !== null && password === 'yunzhi') {
  //             let user: User;
  //             user = {
  //               id: randomNumber(),
  //               username,
  //               password
  //             } as User;
  //             // 设置user基本信息
  //             user.name = randomString('姓名');
  //             this.setCurrentLoginUser(user);
  //             return user;
  //           } else {
  //             return new Observable<HttpErrorResponse>(subscriber => {
  //               subscriber.error(new HttpErrorResponse({status: 401}));
  //               subscriber.complete();
  //             });
  //           }
  //         }
  //       }
  //     },
  //     {
  //       method: 'GET',
  //       url: this.baseUrl + '/me',
  //       description: '获取当前登录用户',
  //       result: () => {
  //         console.log('current');
  //         return this.getCurrentLoginUser();
  //       }
  //     },
  //   ];
  // }
}

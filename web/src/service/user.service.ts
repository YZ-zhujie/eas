import {Injectable} from '@angular/core';
import {User} from '../entity/user';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable, ReplaySubject} from 'rxjs';
import {map, tap} from 'rxjs/operators';
import {Router} from '@angular/router';
import {Page} from '@yunzhi/ng-common';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  protected baseUrl = 'user';
  private currentLoginUser: User | null | undefined;


  constructor(protected httpClient: HttpClient,
              private router: Router,
  ) {
  }

  /**
   * buffer 设置为 1
   * 只保留最新的登录用户
   */
  private currentLoginUser$ = new ReplaySubject<User>(1);

  /**
   * 是否默认密码观察者
   */
  public defaultPassword$ = new ReplaySubject<boolean>(1);

  /**
   * 登录成功后触发的回调函数
   */
  private loginTriggerCallbacks = new Array<() => void>();

  /**
   * 用户注销时触发的回调函数
   * 一般用于清除缓存
   */
  public logoutTriggerCallbacks = new Array<() => void>();

  /**
   * 获取当前登录用户
   */
  getCurrentLoginUser$(): Observable<User> {
    return this.currentLoginUser$;
  }

  /**
   * 请求当前登录用户
   */
  initCurrentLoginUser(callback?: () => void): Observable<User> {
    return new Observable<User>(subscriber => {
      this.httpClient.get<User>(`${this.baseUrl}/currentLoginUser`)
        .subscribe(
          (user: User) => {
            this.triggerLoginCallbacks();
            this.setCurrentLoginUser(user);
          }, () => {
            if (callback) {
              callback();
            }
            try {
              return;
              this.router.navigateByUrl('/login').then();
            } catch (e) {
              console.error('在跳转路由时发生错误', '/login');
            }
          },
          () => {
            if (callback) {
              callback();
            }
          });
    });
  }

  /**
   * 登录用户
   */
  login(user: {username: string, password: string}): Observable<User> {
    // 新建Headers，并添加认证信息
    let headers = new HttpHeaders();
    // 添加认证信息
    headers = headers.append('Authorization',
      'Basic ' + btoa(user.username + ':' + encodeURIComponent(user.password)));
    // 发起get请求并返回
    return this.httpClient.get<User>(`${this.baseUrl}/login`, {headers})
      .pipe(tap(data => {
        console.log('登录返回结果', data);
        this.setCurrentLoginUser(data);
      }));
  }

  /**
   * 注销用户
   */
  logout(): Observable<void> {
    return this.httpClient.get<void>(`${this.baseUrl}/logout`).pipe(map(() => {
      this.triggerLogoutCallbacks();
      this.setCurrentLoginUser(null);
    }));
  }

  /**
   * 设置当前登录用户
   * @param user 登录用户
   */
  setCurrentLoginUser(user: User | null): void {
    this.currentLoginUser = user;
    // @ts-ignore
    this.currentLoginUser$.next(user);
  }

  /**
   * 调用登录成功后的回调函数
   */
  public triggerLoginCallbacks(): void {
    this.loginTriggerCallbacks.forEach(callback => {
      if (callback) {
        callback();
      }
    });
  }

  /**
   * 调用注销后的回调函数
   */
  public triggerLogoutCallbacks(): void {
    this.logoutTriggerCallbacks.forEach(callback => {
      if (callback) {
        callback();
      }
    });
  }
  page({
         name,
         page,
         size = 20
       }: { name: string, page: number, size?: number}): Observable<Page<User>> {
    const httpParams = new HttpParams()
      .append('name', name ? name : '')
      .append('page', page.toString())
      .append('size', size.toString());
    return this.httpClient.get<Page<User>>('/user/page', {params: httpParams});
  }
  /*
* 个人中心
* */
  me(): Observable<User> {
    const url = '/user/me';
    return this.httpClient.get<User>(url);
  }


}

import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {BaseMenu} from '../../../common/base-menu';
import {UserService} from '../../../service/user.service';
import {Router} from '@angular/router';
import {RoleType} from '../../../entity/enum/role-type';
import {isNotNullOrUndefined} from '../../../common/utils';
import { environment } from 'src/environments/environment';
import {User} from '../../../entity/user';
import { menus } from 'src/conf/menu.config';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  menus = new Array<BaseMenu>();
  environment = environment;
  private subscription: Subscription | undefined;

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.menus = [];
    this.subscription = this.userService.getCurrentLoginUser$().subscribe((user: { identity: RoleType }) => {
      this.menus = [];
      if (user) {
        menus.forEach(menu => {
            if (menu.roles.indexOf(user.identity) >= 0) {
              this.menus.push(menu);
            }
          }
        );
      }
    });
  }

  /**
   * 判断当前菜单是否激活
   * @param menu 菜单
   */
  active(menu: BaseMenu): boolean {
    // 截取/的位置
    const start = this.router.url.indexOf('/');
    const end = this.router.url.indexOf('/', start + 1);

    // 定义主路由
    let mainRoute: string;

    // 根据是否有第2个/选择截取方式
    if (end !== -1) {
      mainRoute = this.router.url.substring(start + 1, end);
    } else {
      mainRoute = this.router.url.substring(start + 1, this.router.url.length);
    }

    // 判断当前路由是否激活
    return mainRoute === menu.url;
  }

  getBackgroundColor(menu: BaseMenu): string | undefined {
    if (this.active(menu)) {
      return environment.color;
    }
    return;
  }

  getTextColor(menu: BaseMenu): string | undefined {
    if (this.active(menu)) {
      return 'white';
    }
    return;
  }

  OnDestroy(): void {
    if (isNotNullOrUndefined(this.subscription)) {
      /** 取消订阅 */
      this.subscription.unsubscribe();
    }
  }
}

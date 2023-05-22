import {Component, OnInit} from '@angular/core';
import {UserService} from '../../../service/user.service';
import {Router} from '@angular/router';
import {Subscription} from 'rxjs';
import {User} from '../../../entity/user';
import {environment} from 'src/environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  // 当前用户
  currentUser: User | undefined;

  environment = environment;

  private subscription: Subscription | undefined;

  constructor(private router: Router,
              private userService: UserService
  ) {
  }

  ngOnInit(): void {
    this.subscription = this.userService.getCurrentLoginUser$()
      .subscribe(user => {
        this.currentUser = user;
        console.log('header getCurrentLoginUser$', user);
      });
  }

  onLogout(): void {
    /**
     * complete 时跳转
     */
    this.userService.logout()
      .subscribe(() => {
        }, (error) => {
          console.error('error', error);
        },
        () => {
          this.router.navigateByUrl('login').then();
        }
      );
  }

}

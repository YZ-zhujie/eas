import { Component, OnInit } from '@angular/core';
import {User} from '../../../entity/user';
import {UserService} from '../../../service/user.service';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  user: User;
  constructor(private userService: UserService) {
  }
  ngOnInit(): void {
    this.userService.me().subscribe( user => {
      this.user = user;
      console.log(user);
    });
  }

}

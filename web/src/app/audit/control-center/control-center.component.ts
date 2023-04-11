import { Component, OnInit } from '@angular/core';
import {User} from '../../../entity/user';
import {AuditService} from '../audit-service';
import {FormControl} from '@angular/forms';
import {Random} from '../../../common/utils';
import {Apply} from '../../../entity/apply';

@Component({
  selector: 'app-control-center',
  templateUrl: './control-center.component.html',
  styleUrls: ['./control-center.component.css']
})
export class ControlCenterComponent implements OnInit {
  users: User[] = [];
  constructor(public auditService: AuditService) { }
  userId = new FormControl();
  ngOnInit(): void {
    this.userId.valueChanges.subscribe((value: number) => {
      this.setCurrentUser(Number(value));
    });
    this.userId.setValue(1);
    // 待删
    // this.addApplyForCurrentUser();
    // this.auditService.submitApplysOfCurrentUser();
    // this.userId.setValue(2);
  }
  setCurrentUser(value: number): void {
    const filteredUsers = this.auditService.users.filter(user => user.id === value);
    console.log('valueChanges is called', filteredUsers, typeof value);
    if (filteredUsers.length > 0) {
      this.auditService.currentUser = filteredUsers[0];
    }
  }

  addApplyForCurrentUser(): void {
    // 找到当前用户可用申请
    const availableApplyTypes = this.auditService.getApplyTypesOfCurrentUser();
    // 为每种申请随机新建一个申请
    availableApplyTypes.forEach(applyType => {
      this.auditService.
      addApply({reason: Random.nextString('理由', 4),
        destination: Random.nextString('目的地', 4)} as Apply, applyType);
    });
  }

}

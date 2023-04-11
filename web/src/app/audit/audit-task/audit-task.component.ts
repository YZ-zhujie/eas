import { Component, OnInit } from '@angular/core';
import {AuditService} from '../audit-service';
import {AuditStatus} from '../../../entity/audit/audit-status';
import {AuditUser} from '../../../entity/audit/audit-user';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Apply} from '../../../entity/apply';
import {AuditOpinion} from '../../../entity/audit/audit-opinion';
import {RecordNode} from '../../../entity/audit/record-node';

@Component({
  selector: 'app-audit-task',
  templateUrl: './audit-task.component.html',
  styleUrls: ['./audit-task.component.css']
})
export class AuditTaskComponent implements OnInit {

  formGroup = new FormGroup({
    reason: new FormControl(),
    destination: new FormControl(),
    result: new FormControl(true, Validators.required),
    opinion: new FormControl('', Validators.required),
    returnNodeWeight: new FormControl(1)
  });

  auditUserId!: number;

  status = AuditStatus.willAudit.value as AuditStatus;
  AuditStatus = AuditStatus;
  recordNodes: RecordNode[] = [];
  constructor(public auditService: AuditService) { }
  auditUsers = [] as AuditUser[];
  auditUser: AuditUser | undefined;
  apply: Apply | undefined;
  ngOnInit(): void {
    this.auditUsers = this.auditService.getAuditUsersOfCurrentUser();
    console.log('ngOnInit', this.auditUsers);
  }

  isSame(status: number): boolean {
    return this.status === status;
  }

  setStatus(value: AuditStatus): void {
    this.status = value;
    this.auditUsers = this.auditService.getAuditUsersOfCurrentUser();
    if (AuditStatus.alreadyAudit.value === value) {
      this.recordNodes = this.auditService.getRecordNodesOfCurrentUser();
    }
  }

  get AuditUsers(): AuditUser[] {
    this.setStatus(this.status);
    const auditUsers = this.auditUsers.filter(auditUser => auditUser.status === this.status);
    return auditUsers;
  }

  showModal(id: number): void {
    this.auditUserId = id;
    this.auditUser = this.auditService.getAuditUserById(id) as AuditUser;
    this.apply = this.auditUser.applyNode.apply;
    this.auditService.setAuditUserAuditStatus(this.auditUser, AuditStatus.auditing.value);
    this.formGroup.setValue({
      reason: this.apply.reason,
      destination: this.apply.destination,
      result: true,
      opinion: '',
      returnNodeWeight: 1
    });
  }

  onSubmit(): void {
    console.log('提交审核结果');
    this.auditService.auditApply(
      this.auditUserId,
      Boolean(this.formGroup.get('result')?.value),
      String(this.formGroup.get('opinion')?.value),
      Number(this.formGroup.get('returnNodeWeight')?.value)
    );
  }
}

import { Component, OnInit } from '@angular/core';
import {AuditService} from '../audit-service';
import {ApplyType} from '../../../entity/apply-type';
import {FormControl, FormGroup} from '@angular/forms';
import {Apply} from '../../../entity/apply';

@Component({
  selector: 'app-audit-apply-add',
  templateUrl: './audit-apply-add.component.html',
  styleUrls: ['./audit-apply-add.component.css']
})
export class AuditApplyAddComponent implements OnInit {

  constructor(public auditService: AuditService) { }

  applyTypes: ApplyType[] = [];

  applyTypeId = new FormControl();
  formGroup = new FormGroup({
    reason: new FormControl(),
    destination: new FormControl()
  });
  applyType: ApplyType | undefined;

  ngOnInit(): void {
    this.applyTypes = this.auditService.getApplyTypesOfCurrentUser();
    this.applyTypeId.valueChanges.subscribe(applyTypeId => {
      this.setApplyTypeById(Number(applyTypeId));
    });
  }

  private setApplyTypeById(applyTypeId: number): void {
    const applyTypes = this.applyTypes.filter(applyType => applyType.id === applyTypeId);
    if (applyTypes.length > 0) {
      this.applyType = applyTypes[0];
    }
  }

  onSubmit(): void {
    this.auditService.addApply(this.formGroup.value as Apply, this.applyType as ApplyType);
    console.log('onSubmit', this.auditService.applys);
  }
}

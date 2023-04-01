import { Component, OnInit } from '@angular/core';
import {AuditService} from '../audit-service';
import {ApplyNode} from '../../../entity/audit/apply-node';
import {AuditStatus} from '../../../entity/audit/audit-status';
import {ApplyStatus} from '../../../entity/audit/apply-status';

@Component({
  selector: 'app-audit-apply',
  templateUrl: './audit-apply.component.html',
  styleUrls: ['./audit-apply.component.css']
})
export class AuditApplyComponent implements OnInit {

  constructor(public auditService: AuditService) { }
  ApplyStatus = ApplyStatus;
  ngOnInit(): void {
  }
  showNodeByApplyNodes(applyNodes: ApplyNode[]): string {
    let str = '';
    for (let i = 0; i < applyNodes.length; i++) {
      if (i !== 0) {
        str = str + ' ==> ';
      }
      str = str + this.auditService.getUserById(applyNodes[i].reference)?.name;
    }
    return str;
  }

  onSubmit(id: number): void {
    this.auditService.setApplyStatusById(id, ApplyStatus.auditing.value);
  }
}

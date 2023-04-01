import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {AuditService} from '../audit-service';
import {User} from '../../../entity/user';
import {FormControl} from '@angular/forms';
import {AuditNode} from '../../../entity/audit/audit-node';
import {AuditType} from '../../../entity/audit/audit-type';

@Component({
  selector: 'app-audit-index',
  templateUrl: './audit-index.component.html',
  styleUrls: ['./audit-index.component.css']
})
export class AuditIndexComponent implements OnInit {
  constructor(public auditService: AuditService) { }
  ngOnInit(): void {
  }

  showNodeByAuditNodes(auditNodes: AuditNode[]): string {
    let str = '';
    for (let i = 0; i < auditNodes.length; i++) {
      if (i !== 0) {
        str = str + ' ==> ';
      }
      str = str + this.auditService.getUserById(auditNodes[i].reference)?.name;
    }
    return str;
  }
}

/*
 * 申请类型
 * */

import {Field} from './field';
import {AuditNode} from './audit/audit-node';

export interface ApplyType {
  id: number;
  // 申请名称
  name: string;

  fields: Field[];

  auditNodes: AuditNode[];
}

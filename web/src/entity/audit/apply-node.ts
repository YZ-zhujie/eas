import {AuditType} from './audit-type';
import {AuditStatus} from './audit-status';
import {User} from '../user';
import {Apply} from '../apply';
import {AuditResult} from './audit-result';
import {AuditUser} from './audit-user';

export interface ApplyNode {
  id: number;
  type: AuditType;
  status: AuditStatus;
  user: User;
  opinion: string;
  apply: Apply;
  time: number;
  result: AuditResult;
  weight: number;
  reference: number; // 不同表对应id
}

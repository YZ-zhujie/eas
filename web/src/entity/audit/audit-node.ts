import {AuditType} from './audit-type';
import {ApplyType} from '../apply-type';
import {User} from '../user';

export interface AuditNode {
  id: number;
  type: AuditType;
  reference: number;
  applyType: ApplyType;
  front: AuditNode;
  next: AuditNode;
  users: User[];
}

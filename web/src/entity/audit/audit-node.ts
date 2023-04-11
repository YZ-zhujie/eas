import {AuditType} from './audit-type';
import {User} from '../user';

export interface AuditNode {
  id: number;
  type: AuditType;
  reference: number;
  front: AuditNode;
  next: AuditNode;
  users: User[];
}

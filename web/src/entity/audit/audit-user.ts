import {ApplyNode} from './apply-node';
import {User} from '../user';
import {AuditStatus} from './audit-status';

export interface AuditUser {
  id: number;
  applyNode: ApplyNode;
  user: User;
  status: AuditStatus;
  isShow: boolean; // 是否对当前用户显示
}
